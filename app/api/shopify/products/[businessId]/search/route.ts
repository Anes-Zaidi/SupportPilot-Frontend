import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/app/lib/encryption';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { productsCacheService } from '@/app/services/cache';
import { embeddingService } from '@/app/services/embeddingService';
import { getLogger } from '@/app/core';
import { config } from '@/app/core/config';

const logger = getLogger('ShopifyProductSearchAPI');

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  try {
    const { businessId } = await params;
    const businessIdNum = parseInt(businessId);
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const limit = searchParams.get('limit') || '10';
    const useCache = searchParams.get('cache') !== 'false';

    if (!businessId) {
      return NextResponse.json(
        { success: false, error: 'Business ID is required' },
        { status: 400 }
      );
    }

    if (!query.trim()) {
      return NextResponse.json(
        { success: false, error: 'Search query is required' },
        { status: 400 }
      );
    }

    logger.info(`Searching products for business ${businessId}, query: "${query}", limit: ${limit}, useCache: ${useCache}`);

    // Check cache first if enabled
    if (useCache) {
      const cachedResult = await productsCacheService.getProductSearch(businessIdNum, query);
      if (cachedResult.data) {
        logger.info(`Returning ${cachedResult.data.results.length} cached search results for business ${businessId}`);
        return NextResponse.json({
          success: true,
          products: cachedResult.data.results,
          total: cachedResult.data.results.length,
          query: cachedResult.data.query,
          cached: true
        });
      }
    }

    // Fetch integration
    const { data: integration, error: integrationError } = await PrivateSupabaseClient
      .from('integrations')
      .select('*')
      .eq('business_id', parseInt(businessId))
      .eq('platform', 'shopify')
      .single();

    if (integrationError || !integration) {
      return NextResponse.json(
        { success: false, error: 'No integration found' },
        { status: 404 }
      );
    }

    // Decrypt access token and search products from Shopify
    const decryptedToken = decrypt(integration.access_token);
    const searchUrl = `https://${integration.store_url}/admin/api/${integration.api_version}/products.json?limit=${limit}&title=${encodeURIComponent(query)}`;

    const response = await fetch(searchUrl, {
      method: 'GET',
      headers: {
        'X-Shopify-Access-Token': decryptedToken,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: 'Failed to search products from Shopify' },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    // Transform products to a consistent format
    const searchResults = data.products?.map((product: any) => ({
      id: product.id,
      title: product.title,
      image: product.images?.[0]?.src || null,
      variants: product.variants?.map((variant: any) => ({
        id: variant.id,
        title: variant.title,
        price: variant.price,
        inventory_quantity: variant.inventory_quantity
      })) || [],
      inventory: product.variants?.reduce((total: number, variant: any) => 
        total + (variant.inventory_quantity || 0), 0) || 0,
      price_range: {
        min: Math.min(...(product.variants?.map((v: any) => parseFloat(v.price)) || [0])),
        max: Math.max(...(product.variants?.map((v: any) => parseFloat(v.price)) || [0])),
        currency: integration.store_url?.includes('.myshopify.com') ? 'USD' : 'USD'
      }
    })) || [];

    // Cache the search results
    if (useCache && searchResults.length > 0) {
      logger.info(`💾 Caching ${searchResults.length} search results for business ${businessId}, query: "${query}" (TTL: ${config.CACHE_TTL_PRODUCT_SEARCH}s)`);
      const searchData = {
        query,
        results: searchResults,
        business_id: businessIdNum
      };
      // Use config TTL for product search
      await productsCacheService.setProductSearch(businessIdNum, query, searchData);
    }

    // Embed and store search results in vector database (only on cache miss - fresh data)
    if (searchResults.length > 0) {
      logger.info(`🧠 Embedding and storing ${searchResults.length} search results for semantic search`);
      try {
        await embedAndStoreProducts(businessIdNum, searchResults);
        logger.debug(`✅ Successfully embedded and stored search results for business ${businessId}`);
      } catch (embeddingError) {
        logger.warn(`⚠️ Failed to embed search results for business ${businessId}`, embeddingError);
        // Don't fail the request if embedding fails
      }
    }

    return NextResponse.json({
      success: true,
      products: searchResults,
      total: searchResults.length,
      query,
      cached: false
    });

  } catch (error) {
    logger.error('Product search error', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to search products',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

/**
 * Embed and store products in vector database for semantic search
 */
async function embedAndStoreProducts(businessId: number, products: any[]) {
  const logger = getLogger('ProductSearchEmbedding');
  
  // Process products in batches to avoid overwhelming the embedding service
  const batchSize = 3; // Smaller batch size for search results
  const batches = [];
  
  for (let i = 0; i < products.length; i += batchSize) {
    batches.push(products.slice(i, i + batchSize));
  }
  
  for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
    const batch = batches[batchIndex];
    logger.debug(`Processing search batch ${batchIndex + 1}/${batches.length} (${batch.length} products)`);
    
    // Process each product in the batch
    const embeddingPromises = batch.map(async (product) => {
      try {
        // Create a comprehensive text representation of the product
        const productText = createProductText(product);
        
        // Prepare product data for embedding
        const productData = {
          id: product.id.toString(),
          name: product.title,
          description: productText,
          category: 'product',
          price: product.price_range.min,
          currency: product.price_range.currency,
          // Additional metadata
          variants_count: product.variants.length,
          inventory: product.inventory,
          image_url: product.image,
          price_max: product.price_range.max,
          shopify_product_id: product.id,
          source: 'search' // Mark as coming from search
        };
        
        // Store in vector database
        await embeddingService.storeProductData(businessId, productData);
        
        return { success: true, productId: product.id };
      } catch (error) {
        logger.error(`Failed to embed search product ${product.id}`, error);
        return { success: false, productId: product.id, error };
      }
    });
    
    // Wait for batch to complete
    const results = await Promise.all(embeddingPromises);
    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;
    
    logger.debug(`Search batch ${batchIndex + 1} completed: ${successful} successful, ${failed} failed`);
    
    // Small delay between batches
    if (batchIndex < batches.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 300));
    }
  }
}

/**
 * Create a comprehensive text representation of a product for embedding
 */
function createProductText(product: any): string {
  const parts = [];
  
  // Product title
  parts.push(`Product: ${product.title}`);
  
  // Variants information
  if (product.variants && product.variants.length > 0) {
    const variantTexts = product.variants.map((variant: any) => 
      `${variant.title} - $${variant.price}`
    );
    parts.push(`Variants: ${variantTexts.join(', ')}`);
  }
  
  // Price information
  if (product.price_range) {
    if (product.price_range.min === product.price_range.max) {
      parts.push(`Price: $${product.price_range.min} ${product.price_range.currency}`);
    } else {
      parts.push(`Price Range: $${product.price_range.min} - $${product.price_range.max} ${product.price_range.currency}`);
    }
  }
  
  // Inventory information
  if (product.inventory !== undefined) {
    parts.push(`Available Quantity: ${product.inventory} units`);
  }
  
  return parts.join('\n');
}
