import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/app/lib/encryption';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { productsCacheService } from '@/app/services/cache';
import { embeddingService } from '@/app/services/embeddingService';
import { getLogger } from '@/app/core';
import { config } from '@/app/core/config';

const logger = getLogger('ShopifyProductsAPI');

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  try {
    const { businessId } = await params;
    const businessIdNum = parseInt(businessId);
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit') || '10';
    const useCache = searchParams.get('cache') !== 'false'; // Default to true

    if (!businessId) {
      return NextResponse.json(
        { success: false, error: 'Business ID is required' },
        { status: 400 }
      );
    }

    logger.info(`Fetching products for business ${businessId}, limit: ${limit}, useCache: ${useCache}`);

    let hadCacheMiss = false;
    let hadCacheInvalidation = false;

    // Check cache first if enabled
    if (useCache) {
      const cachedResult = await productsCacheService.getProductsList(businessIdNum);
      
      // Debug log the cached result structure
      logger.debug(`Cached result:`, cachedResult);
      
      if (cachedResult.data && cachedResult.data.products && Array.isArray(cachedResult.data.products)) {
        logger.info(`✅ Cache hit: Returning ${cachedResult.data.products.length} cached products for business ${businessId}`);
        return NextResponse.json({
          success: true,
          products: cachedResult.data.products,
          total: cachedResult.data.total,
          cached: true
        });
      } else if (cachedResult.data) {
        logger.warn(`⚠️ Invalid cached data structure for business ${businessId}, proceeding to fetch from Shopify`);
        logger.debug(`Invalid data structure:`, cachedResult.data);
        // Invalidate the corrupted cache
        await productsCacheService.invalidateProductsList(businessIdNum);
        hadCacheInvalidation = true;
      } else {
        logger.info(`🔄 Cache miss: No cached data found for business ${businessId}`);
        hadCacheMiss = true;
      }
    } else {
      hadCacheMiss = true; // No cache used, so it's a "miss"
    }

    // Check if shopify integration exists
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

    // Decrypt access token and fetch products from Shopify
    const decryptedToken = decrypt(integration.access_token);
    const productsUrl = `https://${integration.store_url}/admin/api/${integration.api_version}/products.json?limit=${limit}`;

    const response = await fetch(productsUrl, {
      method: 'GET',
      headers: {
        'X-Shopify-Access-Token': decryptedToken,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: 'Failed to fetch products from Shopify' },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    // Transform products to a consistent format
    const transformedProducts = data.products?.map((product: any) => ({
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
        currency: integration.store_url?.includes('.myshopify.com') ? 'USD' : 'USD' // Default, should be from shop info
      }
    })) || [];

    // Cache the products for future requests
    if (useCache && transformedProducts.length > 0) {
      logger.info(`💾 Caching ${transformedProducts.length} products for business ${businessId} (TTL: ${config.CACHE_TTL_PRODUCTS_LIST}s)`);
      const productsListData = {
        products: transformedProducts,
        total: transformedProducts.length,
        business_id: businessIdNum
      };
      // Use config TTL for products list
      await productsCacheService.setProductsList(businessIdNum, productsListData);
      
      // Only embed and store products if this was a true cache miss (not cache invalidation)
      if (hadCacheMiss && !hadCacheInvalidation) {
        logger.info(`🔄 Starting embedding and vector storage for ${transformedProducts.length} products`);
        await embedAndStoreProducts(businessIdNum, transformedProducts);
      } else if (hadCacheInvalidation) {
        logger.info(`⏭️ Skipping embedding for cache invalidation - products already embedded`);
      }
    }

    return NextResponse.json({
      success: true,
      products: transformedProducts,
      total: data.products?.length || 0,
      cached: false
    });

  } catch (error) {
    logger.error('Products fetch error', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch products',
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
  const logger = getLogger('ProductEmbedding');
  
  // Process products in batches to avoid overwhelming the embedding service
  const batchSize = 5;
  const batches = [];
  
  for (let i = 0; i < products.length; i += batchSize) {
    batches.push(products.slice(i, i + batchSize));
  }
  
  for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
    const batch = batches[batchIndex];
    logger.debug(`Processing batch ${batchIndex + 1}/${batches.length} (${batch.length} products)`);
    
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
          quantity: product.variants[0].inventory_quantity
        };
        
        // Store in vector database
        await embeddingService.storeProductData(businessId, productData);
        
        return { success: true, productId: product.id };
      } catch (error) {
        logger.error(`Failed to embed product ${product.id}`, error);
        return { success: false, productId: product.id, error };
      }
    });
    
    // Wait for batch to complete
    const results = await Promise.all(embeddingPromises);
    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;
    
    logger.debug(`Batch ${batchIndex + 1} completed: ${successful} successful, ${failed} failed`);
    
    // Small delay between batches
    if (batchIndex < batches.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  logger.info(`✅ Successfully embedded and stored products for business ${businessId}`);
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