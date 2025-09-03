/**
 * Cache Service Usage Examples
 * Demonstrates how to use the new abstract cache architecture
 */

import { 
  cacheService, 
  productsCacheService, 
  searchCacheService, 
  integrationsCacheService 
} from '@/app/services/cache';

// Example 1: Using the unified cache service (backwards compatible)
export async function legacyUsageExample(businessId: number) {
  // Old way - still works for backwards compatibility
  const products = await cacheService.getProducts(businessId);
  
  if (!products) {
    // Fetch from API and cache
    const freshProducts = await fetchProductsFromAPI(businessId);
    await cacheService.setProducts(businessId, freshProducts);
    return freshProducts;
  }
  
  return products;
}

// Example 2: Using specialized cache services (recommended)
export async function modernUsageExample(businessId: number) {
  // New way - using specialized services
  const result = await productsCacheService.getProductsList(businessId);
  
  if (!result.data) {
    // Cache miss - fetch from API
    const freshProducts = await fetchProductsFromAPI(businessId);
    const cacheData = {
      products: freshProducts,
      total: freshProducts.length,
      business_id: businessId
    };
    
    await productsCacheService.setProductsList(businessId, cacheData);
    return freshProducts;
  }
  
  // Cache hit
  return result.data.products;
}

// Example 3: Individual product caching
export async function productCacheExample(productId: string) {
  // Get full product details
  const fullProduct = await productsCacheService.getProduct(productId, 'full');
  
  if (!fullProduct.data) {
    const productData = await fetchProductFromAPI(productId);
    await productsCacheService.setProduct(productId, productData, 'full');
    return productData;
  }
  
  return fullProduct.data;
}

// Example 4: Search caching
export async function searchCacheExample(businessId: number, query: string) {
  // Check if we have cached results for this query
  const cachedResults = await searchCacheService.getQueryResults(businessId, query);
  
  if (!cachedResults.data) {
    // Perform search and cache results
    const searchResults = await performSearch(query);
    
    // Cache the results
    await searchCacheService.setQueryResults(businessId, query, searchResults);
    
    // Add to search history
    await searchCacheService.addToSearchHistory(businessId, 'product', {
      query,
      results: searchResults,
      result_count: searchResults.length
    });
    
    return searchResults;
  }
  
  return cachedResults.data;
}

// Example 5: Integration caching
export async function integrationCacheExample(businessId: number) {
  // Get Shopify integration
  const shopifyIntegration = await integrationsCacheService.getShopifyIntegration(businessId);
  
  if (!shopifyIntegration.data) {
    const integration = await fetchShopifyIntegration(businessId);
    await integrationsCacheService.setShopifyIntegration(businessId, integration);
    return integration;
  }
  
  return shopifyIntegration.data;
}

// Example 6: Batch operations
export async function batchCacheExample(productIds: string[]) {
  // Get multiple products at once
  const results = await productsCacheService.getMultipleProducts(productIds, 'minimal');
  
  const cachedProducts: any[] = [];
  const missingIds: string[] = [];
  
  results.forEach((result, index) => {
    if (result.data) {
      cachedProducts.push(result.data);
    } else {
      missingIds.push(productIds[index]);
    }
  });
  
  // Fetch missing products
  if (missingIds.length > 0) {
    const missingProducts = await fetchMultipleProducts(missingIds);
    
    // Cache the missing products
    const cacheEntries = missingProducts.map(product => ({
      id: product.id,
      data: product
    }));
    
    await productsCacheService.setMultipleProducts(cacheEntries, 'minimal');
    
    cachedProducts.push(...missingProducts);
  }
  
  return cachedProducts;
}

// Example 7: Cache warming
export async function cacheWarmingExample(businessId: number) {
  // Warm the products cache
  const products = await productsCacheService.warmProductsListCache(
    businessId,
    () => fetchProductsFromAPI(businessId),
    3600 // 1 hour TTL
  );
  
  // Warm multiple caches for a business
  await cacheService.warmBusinessCache(businessId, {
    products: () => fetchProductsFromAPI(businessId),
    integrations: () => fetchIntegrationsForBusiness(businessId)
  });
  
  return products;
}

// Example 8: Cache invalidation
export async function cacheInvalidationExample(businessId: number, productId: string) {
  // Invalidate specific product cache
  await productsCacheService.invalidateProduct(productId);
  
  // Invalidate all products for a business
  await productsCacheService.invalidateAllProductsForBusiness(businessId);
  
  // Invalidate all cache for a business
  await cacheService.invalidateAllForBusiness(businessId);
}

// Example 9: Health checks
export async function healthCheckExample() {
  // Check overall cache health
  const isHealthy = await cacheService.isHealthy();
  
  // Check specific service health
  const productsHealthy = await productsCacheService.isHealthy();
  const searchHealthy = await searchCacheService.isHealthy();
  const integrationsHealthy = await integrationsCacheService.isHealthy();
  
  return {
    overall: isHealthy,
    products: productsHealthy,
    search: searchHealthy,
    integrations: integrationsHealthy
  };
}

// Example 10: Direct access to specialized features
export async function advancedUsageExample(businessId: number) {
  // Use products cache for inventory tracking
  await productsCacheService.setInventory(businessId, 'product_123', 50, 300); // 5 min TTL
  const inventory = await productsCacheService.getInventory(businessId, 'product_123');
  
  // Use search cache for analytics
  const searchHistory = await searchCacheService.getSearchHistory(businessId, 'product');
  
  // Use integrations cache for status monitoring
  const integrationStatus = await integrationsCacheService.getIntegrationStatus(businessId, 'shopify');
  
  return {
    inventory: inventory.data,
    searchHistory: searchHistory.data,
    integrationStatus: integrationStatus.data
  };
}

// Mock API functions (replace with actual implementations)
async function fetchProductsFromAPI(businessId: number): Promise<any[]> {
  // Implementation would call your actual API
  return [];
}

async function fetchProductFromAPI(productId: string): Promise<any> {
  // Implementation would call your actual API
  return {};
}

async function fetchMultipleProducts(productIds: string[]): Promise<any[]> {
  // Implementation would call your actual API
  return [];
}

async function performSearch(query: string): Promise<any[]> {
  // Implementation would call your search API
  return [];
}

async function fetchShopifyIntegration(businessId: number): Promise<any> {
  // Implementation would call your integration API
  return {};
}

async function fetchIntegrationsForBusiness(businessId: number): Promise<any[]> {
  // Implementation would call your integrations API
  return [];
}


