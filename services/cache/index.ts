/**
 * Cache services index
 * Centralized exports for all cache services
 */

// Export cache service instances
export { productsCacheService } from './ProductsCacheService';
export { searchCacheService } from './SearchCacheService';
export { integrationsCacheService } from './IntegrationsCacheService';

// Export a default cache service (using products cache as default)
export { productsCacheService as cacheService } from './ProductsCacheService';

// Export types from individual service files
export type {
  ProductData,
  ProductsListData,
  ProductSearchData
} from './ProductsCacheService';

export type {
  SearchHistoryEntry,
  SearchResultsData
} from './SearchCacheService';

export type {
  IntegrationData,
  IntegrationStatus
} from './IntegrationsCacheService';

export { BaseCacheService } from './BaseCacheService';
export type { CacheResult, CacheOptions } from './BaseCacheService';
export { ProductsCacheService } from './ProductsCacheService';
export { SearchCacheService } from './SearchCacheService';
export { IntegrationsCacheService } from './IntegrationsCacheService';


