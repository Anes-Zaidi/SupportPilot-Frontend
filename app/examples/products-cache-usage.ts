/**
 * Products Cache Service Usage Examples
 * Demonstrates how to use the ProductsCacheService in various scenarios
 */

import { productsCacheService } from '@/app/services/cache';
import { warmProductsListCache, warmProductCache } from '@/app/lib/cache/productsCacheWarming';
import logger from '@/app/core/logger';

// Example 1: Basic products list caching
export async function getBusinessProducts(businessId: number) {
  try {
    // Try to get from cache first
    const cachedResult = await productsCacheService.getProductsList(businessId);
    
    if (cachedResult.data) {
      logger.info(`Found ${cachedResult.data.products.length} cached products`);
      return cachedResult.data.products;
    }

    // If not in cache, fetch from API and cache the result
    const response = await fetch(`/api/shopify/products/${businessId}`);
    const data = await response.json();
    
    if (data.success) {
      const productsListData = {
        products: data.products,
        total: data.total,
        business_id: businessId
      };
      
      // Cache for 1 hour (3600 seconds)
      await productsCacheService.setProductsList(businessId, productsListData, 3600);
      
      return data.products;
    }
    
    return [];
  } catch (error) {
    logger.error('Error fetching products:', error);
    return [];
  }
}

// Example 2: Individual product caching with different cache types
export async function getProductDetails(productId: string, businessId: number, detailed: boolean = true) {
  try {
    const cacheType = detailed ? 'full' : 'minimal';
    
    // Check cache first
    const cachedResult = await productsCacheService.getProduct(productId, cacheType);
    
    if (cachedResult.data) {
      logger.info(`Found cached product ${productId} (${cacheType})`);
      return cachedResult.data;
    }

    // Warm cache if not found
    const product = await warmProductCache(productId, businessId, cacheType, 1800); // 30 minutes
    
    return product;
  } catch (error) {
    logger.error('Error fetching product details:', error);
    return null;
  }
}

// Example 3: Product search with caching
export async function searchProducts(businessId: number, query: string) {
  try {
    // Check if search results are cached
    const cachedResult = await productsCacheService.getProductSearch(businessId, query);
    
    if (cachedResult.data) {
      logger.info(`Found ${cachedResult.data.results.length} cached search results for "${query}"`);
      return cachedResult.data.results;
    }

    // Fetch from search API
    const response = await fetch(`/api/shopify/products/search/${businessId}?q=${encodeURIComponent(query)}`);
    const data = await response.json();
    
    if (data.success) {
      // Results are automatically cached by the API endpoint
      return data.products;
    }
    
    return [];
  } catch (error) {
    logger.error('Error searching products:', error);
    return [];
  }
}

// Example 4: Inventory management with caching
export async function getProductInventory(businessId: number, productId: string) {
  try {
    // Check cache first (inventory has shorter TTL)
    const cachedResult = await productsCacheService.getInventory(businessId, productId);
    
    if (cachedResult.data) {
      logger.info(`Found cached inventory for product ${productId}: ${cachedResult.data.quantity}`);
      return cachedResult.data;
    }

    // Fetch from inventory API
    const response = await fetch(`/api/shopify/inventory/${businessId}?product_id=${productId}`);
    const data = await response.json();
    
    if (data.success) {
      // Inventory is automatically cached by the API endpoint
      return data.inventory;
    }
    
    return null;
  } catch (error) {
    logger.error('Error fetching inventory:', error);
    return null;
  }
}

// Example 5: Batch operations
export async function getMultipleProducts(productIds: string[], cacheType: 'full' | 'minimal' = 'full') {
  try {
    // Get multiple products from cache
    const cachedResults = await productsCacheService.getMultipleProducts(productIds, cacheType);
    
    const products = [];
    const missingProductIds = [];
    
    for (let i = 0; i < cachedResults.length; i++) {
      const result = cachedResults[i];
      if (result.data) {
        products.push(result.data);
      } else {
        missingProductIds.push(productIds[i]);
      }
    }
    
    logger.info(`Found ${products.length} cached products, ${missingProductIds.length} missing`);
    
    // For missing products, you would typically fetch them individually
    // and then cache them using setMultipleProducts
    
    return products;
  } catch (error) {
    logger.error('Error fetching multiple products:', error);
    return [];
  }
}

// Example 6: Cache invalidation scenarios
export async function handleProductUpdate(businessId: number, productId: string) {
  try {
    // When a product is updated, invalidate its cache
    await productsCacheService.invalidateProduct(productId);
    
    // Also invalidate the products list since it might contain this product
    await productsCacheService.invalidateProductsList(businessId);
    
    logger.info(`Invalidated cache for product ${productId} and business ${businessId} products list`);
  } catch (error) {
    logger.error('Error invalidating cache:', error);
  }
}

export async function handleInventoryUpdate(businessId: number, productId: string) {
  try {
    // When inventory changes, invalidate inventory cache
    await productsCacheService.invalidateInventory(businessId, productId);
    
    // Also invalidate the product cache since inventory is part of product data
    await productsCacheService.invalidateProduct(productId);
    
    logger.info(`Invalidated inventory and product cache for ${productId}`);
  } catch (error) {
    logger.error('Error invalidating inventory cache:', error);
  }
}

// Example 7: Cache warming for better performance
export async function warmCacheForNewBusiness(businessId: number) {
  try {
    logger.info(`Warming cache for new business ${businessId}`);
    
    // Warm the products list cache
    const productsListData = await warmProductsListCache(businessId, { 
      limit: 50,  // Get top 50 products
      ttl: 3600   // Cache for 1 hour
    });
    
    if (productsListData) {
      // Warm individual product caches for the first 10 products
      const topProducts = productsListData.products.slice(0, 10);
      
      const warmingPromises = topProducts.map(product =>
        warmProductCache(product.id, businessId, 'minimal', 1800) // 30 minutes
      );
      
      await Promise.all(warmingPromises);
      
      logger.info(`Successfully warmed cache for business ${businessId}: ${productsListData.products.length} products list + ${topProducts.length} individual products`);
    }
    
  } catch (error) {
    logger.error('Error warming cache:', error);
  }
}

// Example 8: Cache health monitoring
export async function checkCacheHealth() {
  try {
    const isHealthy = await productsCacheService.isHealthy();
    const stats = await productsCacheService.getStats();
    
    logger.info(`Cache health: ${isHealthy ? 'Healthy' : 'Unhealthy'}`);
    
    if (stats) {
      logger.info('Cache stats:', stats);
    }
    
    return { healthy: isHealthy, stats };
  } catch (error) {
    logger.error('Error checking cache health:', error);
    return { healthy: false, stats: null };
  }
}

// Example 9: Using cache in React components (with hooks)
export function useProductsCache(businessId: number) {
  // This would typically be implemented as a React hook
  // Here's the logic you'd use inside the hook
  
  const fetchProducts = async () => {
    return await getBusinessProducts(businessId);
  };
  
  const invalidateCache = async () => {
    await productsCacheService.invalidateProductsList(businessId);
  };
  
  const warmCache = async () => {
    await warmProductsListCache(businessId);
  };
  
  return {
    fetchProducts,
    invalidateCache,
    warmCache
  };
}

// Example 10: Error handling and fallback strategies
export async function getProductsWithFallback(businessId: number) {
  try {
    // Try cache first
    const cachedResult = await productsCacheService.getProductsList(businessId);
    
    if (cachedResult.data) {
      return { 
        products: cachedResult.data.products, 
        source: 'cache',
        timestamp: cachedResult.timestamp 
      };
    }

    // Try API
    const response = await fetch(`/api/shopify/products/${businessId}`);
    const data = await response.json();
    
    if (data.success) {
      return { 
        products: data.products, 
        source: 'api',
        timestamp: new Date().toISOString() 
      };
    }
    
    // Fallback: try to get stale cache data if available
    const staleResult = await productsCacheService.get(`products_list_${businessId}_stale`);
    
    if (staleResult.data) {
      logger.warn('Using stale cache data as fallback');
      return { 
        products: staleResult.data, 
        source: 'stale_cache',
        timestamp: staleResult.timestamp 
      };
    }
    
    return { products: [], source: 'empty', timestamp: new Date().toISOString() };
    
  } catch (error) {
    logger.error('Error in getProductsWithFallback:', error);
    return { products: [], source: 'error', timestamp: new Date().toISOString() };
  }
}
