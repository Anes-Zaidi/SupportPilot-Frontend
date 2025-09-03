/**
 * Products Cache Warming Utilities
 * Provides utilities for pre-loading and warming the products cache
 */

import { productsCacheService } from '@/app/services/cache';
import { decrypt } from '@/app/lib/encryption';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { getLogger } from '@/app/core';
import type { ProductData, ProductsListData } from '@/app/services/cache';

const logger = getLogger('ProductsCacheWarming');

interface IntegrationData {
  id: number;
  business_id: number;
  platform: string;
  store_url: string;
  access_token: string;
  api_version: string;
}

/**
 * Warm the products list cache for a business
 */
export async function warmProductsListCache(
  businessId: number,
  options: { limit?: number; ttl?: number } = {}
): Promise<ProductsListData | null> {
  const { limit = 50, ttl } = options;
  
  try {
    logger.info(`Warming products list cache for business ${businessId}`);

    const fetchFunction = async (): Promise<ProductsListData> => {
      // Fetch integration
      const { data: integration, error: integrationError } = await PrivateSupabaseClient
        .from('integrations')
        .select('*')
        .eq('business_id', businessId)
        .eq('platform', 'shopify')
        .single();

      if (integrationError || !integration) {
        throw new Error('No Shopify integration found');
      }

      // Fetch products from Shopify
      const products = await fetchShopifyProducts(integration, limit);
      
      return {
        products,
        total: products.length,
        business_id: businessId
      };
    };

    const result = await productsCacheService.warmProductsListCache(businessId, fetchFunction, ttl);
    logger.info(`Successfully warmed products list cache for business ${businessId}: ${result.products.length} products`);
    
    return result;
  } catch (error) {
    logger.error(`Failed to warm products list cache for business ${businessId}`, error);
    return null;
  }
}

/**
 * Warm individual product cache
 */
export async function warmProductCache(
  productId: string,
  businessId: number,
  cacheType: 'full' | 'minimal' = 'full',
  ttl?: number
): Promise<ProductData | null> {
  try {
    logger.info(`Warming product cache for ${productId} (${cacheType})`);

    const fetchFunction = async (): Promise<ProductData> => {
      // Fetch integration
      const { data: integration, error: integrationError } = await PrivateSupabaseClient
        .from('integrations')
        .select('*')
        .eq('business_id', businessId)
        .eq('platform', 'shopify')
        .single();

      if (integrationError || !integration) {
        throw new Error('No Shopify integration found');
      }

      // Fetch single product from Shopify
      const product = await fetchShopifyProduct(integration, productId);
      return product;
    };

    const result = await productsCacheService.warmProductCache(productId, fetchFunction, cacheType, ttl);
    logger.info(`Successfully warmed product cache for ${productId} (${cacheType})`);
    
    return result;
  } catch (error) {
    logger.error(`Failed to warm product cache for ${productId}`, error);
    return null;
  }
}

/**
 * Warm cache for multiple businesses (batch operation)
 */
export async function warmCacheForBusinesses(
  businessIds: number[],
  options: { 
    limit?: number; 
    ttl?: number; 
    concurrent?: number;
    includeProducts?: boolean;
  } = {}
): Promise<{ success: number; failed: number; results: Array<{ businessId: number; success: boolean; error?: string }> }> {
  const { limit = 25, ttl, concurrent = 3, includeProducts = false } = options;
  
  logger.info(`Warming cache for ${businessIds.length} businesses (concurrent: ${concurrent})`);

  const results = [];
  let success = 0;
  let failed = 0;

  // Process businesses in batches to avoid overwhelming the system
  for (let i = 0; i < businessIds.length; i += concurrent) {
    const batch = businessIds.slice(i, i + concurrent);
    
    const batchPromises = batch.map(async (businessId) => {
      try {
        const productsResult = await warmProductsListCache(businessId, { limit, ttl });
        
        if (productsResult && includeProducts) {
          // Warm individual product caches for popular/featured products
          const topProducts = productsResult.products.slice(0, 5); // Top 5 products
          await Promise.all(
            topProducts.map(product => 
              warmProductCache(product.id, businessId, 'minimal', ttl)
            )
          );
        }

        success++;
        return { businessId, success: true };
      } catch (error) {
        failed++;
        return { 
          businessId, 
          success: false, 
          error: error instanceof Error ? error.message : 'Unknown error' 
        };
      }
    });

    const batchResults = await Promise.all(batchPromises);
    results.push(...batchResults);
    
    // Small delay between batches to be respectful to APIs
    if (i + concurrent < businessIds.length) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  logger.info(`Cache warming completed: ${success} successful, ${failed} failed`);
  return { success, failed, results };
}

/**
 * Warm cache based on popular/recent searches
 */
export async function warmCacheFromSearchHistory(
  businessId: number,
  searchQueries: string[],
  ttl?: number
): Promise<{ warmed: number; failed: number }> {
  logger.info(`Warming cache from ${searchQueries.length} search queries for business ${businessId}`);

  let warmed = 0;
  let failed = 0;

  for (const query of searchQueries) {
    try {
      // Check if search result is already cached
      const cachedResult = await productsCacheService.getProductSearch(businessId, query);
      
      if (!cachedResult.data) {
        // Fetch integration
        const { data: integration, error: integrationError } = await PrivateSupabaseClient
          .from('integrations')
          .select('*')
          .eq('business_id', businessId)
          .eq('platform', 'shopify')
          .single();

        if (integrationError || !integration) {
          throw new Error('No Shopify integration found');
        }

        // Search products and cache the results
        const searchResults = await searchShopifyProducts(integration, query);
        
        if (searchResults.length > 0) {
          const searchData = {
            query,
            results: searchResults,
            business_id: businessId
          };
          
          await productsCacheService.setProductSearch(businessId, query, searchData, ttl);
          warmed++;
        }
      }
    } catch (error) {
      logger.error(`Failed to warm cache for search query "${query}"`, error);
      failed++;
    }
  }

  logger.info(`Search cache warming completed: ${warmed} warmed, ${failed} failed`);
  return { warmed, failed };
}

/**
 * Helper function to fetch products from Shopify
 */
async function fetchShopifyProducts(integration: IntegrationData, limit: number): Promise<ProductData[]> {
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
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data = await response.json();
  
  return data.products?.map((product: any) => ({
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
      currency: 'USD'
    }
  })) || [];
}

/**
 * Helper function to fetch a single product from Shopify
 */
async function fetchShopifyProduct(integration: IntegrationData, productId: string): Promise<ProductData> {
  const decryptedToken = decrypt(integration.access_token);
  const productUrl = `https://${integration.store_url}/admin/api/${integration.api_version}/products/${productId}.json`;

  const response = await fetch(productUrl, {
    method: 'GET',
    headers: {
      'X-Shopify-Access-Token': decryptedToken,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.status}`);
  }

  const data = await response.json();
  const product = data.product;

  return {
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
      currency: 'USD'
    }
  };
}

/**
 * Helper function to search products in Shopify
 */
async function searchShopifyProducts(integration: IntegrationData, query: string, limit: number = 10): Promise<ProductData[]> {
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
    throw new Error(`Failed to search products: ${response.status}`);
  }

  const data = await response.json();
  
  return data.products?.map((product: any) => ({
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
      currency: 'USD'
    }
  })) || [];
}
