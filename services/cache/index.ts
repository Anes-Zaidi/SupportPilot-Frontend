/**
 * Cache services index
 * Centralized exports for all cache services
 */

// Export cache service instances
export { searchCacheService } from './SearchCacheService';
export { integrationsCacheService } from './IntegrationsCacheService';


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
export { SearchCacheService } from './SearchCacheService';
export { IntegrationsCacheService } from './IntegrationsCacheService';


