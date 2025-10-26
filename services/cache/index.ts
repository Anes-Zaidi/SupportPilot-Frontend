/**
 * Cache services index
 * Centralized exports for all cache services
 */

// Export cache service instances
export { searchCacheService } from './SearchCacheService';
export { integrationsCacheService } from './IntegrationsCacheService';
export { productsCacheService } from './ProductsCacheService';

// Re-export the general cacheService alias (backwards compatibility)
export { productsCacheService as cacheService } from './ProductsCacheService';

export type {
  SearchHistoryEntry,
  SearchResultsData
} from './SearchCacheService';

export type {
  IntegrationData,
  IntegrationStatus
} from './IntegrationsCacheService';

export type {
  ProductData,
  ProductsListData,
  ProductSearchData
} from './ProductsCacheService';

export { BaseCacheService } from './BaseCacheService';
export type { CacheResult, CacheOptions } from './BaseCacheService';
export { SearchCacheService } from './SearchCacheService';
export { IntegrationsCacheService } from './IntegrationsCacheService';
export { ProductsCacheService } from './ProductsCacheService';


