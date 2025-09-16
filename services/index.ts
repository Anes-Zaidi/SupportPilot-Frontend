/**
 * Services module exports
 * Centralized access to all service modules
 */

export { embeddingService } from './embeddingService';
export { emailService } from './emailService';
export { 
  cacheService,
  productsCacheService,
  searchCacheService,
  integrationsCacheService
} from './cache';

export type { 
  EmbeddingOptions, 
  ChunkingOptions, 
  VectorQueryOptions, 
  VectorQueryResult, 
  VectorQueryResponse,
  UpsertData 
} from './embeddingService';

export type {
  EmailTemplate,
  EmailOptions,
  WaitlistEmailData,
  WelcomeEmailData,
  AffiliateEmailData,
  PasswordResetEmailData,
  EmailResult,
} from './emailService';

export type {
  CacheOptions,
  CacheResult,
  ProductData,
  ProductsListData,
  SearchHistoryEntry,
  SearchResultsData,
  IntegrationData,
  IntegrationStatus
} from './cache';
