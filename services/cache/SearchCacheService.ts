/**
 * Search Cache Service
 * Specialized cache service for handling search-related data and history
 */

import { BaseCacheService, CacheResult } from './BaseCacheService';
import { config } from '@/app/core/config';

export interface SearchHistoryEntry {
  query: string;
  results: any[];
  timestamp: string;
  result_count: number;
}

export interface SearchResultsData {
  query: string;
  results: any[];
  source: string;
  business_id: number;
  data_types: string[];
}

export class SearchCacheService extends BaseCacheService {
  constructor() {
    super('Search');
  }

  protected generateKey(...args: any[]): string {
    const [type, businessId, ...rest] = args;
    
    switch (type) {
      case 'search_history':
        const [dataType] = rest;
        return `search_history:${businessId}:${dataType}`;
      
      case 'search_results':
        const [dataTypeForResults] = rest;
        return `search_result:${businessId}:${dataTypeForResults}`;
      
      case 'search_query':
        const [query] = rest;
        const queryHash = this.hashString(query);
        return `search_query:${businessId}:${queryHash}`;
      
      default:
        throw new Error(`Unknown search key type: ${type}`);
    }
  }

  protected getDefaultTTL(): number {
    return config.CACHE_TTL_DEFAULT;
  }

  private hashString(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(36);
  }

  /**
   * Search history operations
   */
  async getSearchHistory(businessId: number, dataType: string): Promise<CacheResult<SearchHistoryEntry[]>> {
    this.logger.debug(`Getting search history for business ${businessId}, type ${dataType}`);
    return await this.get<SearchHistoryEntry[]>(this.generateKey('search_history', businessId, dataType));
  }

  async addToSearchHistory(businessId: number, dataType: string, entry: Omit<SearchHistoryEntry, 'timestamp'>): Promise<boolean> {
    const historyResult = await this.getSearchHistory(businessId, dataType);
    let history = historyResult.data || [];
    
    // Add new entry with timestamp
    const newEntry: SearchHistoryEntry = {
      ...entry,
      timestamp: new Date().toISOString(),
    };
    
    history.unshift(newEntry);
    
    // Keep only last 5 entries
    if (history.length > 5) {
      history = history.slice(0, 5);
    }
    
    this.logger.debug(`Adding entry to search history for business ${businessId}, type ${dataType}`);
    return await this.set(this.generateKey('search_history', businessId, dataType), history, config.CACHE_TTL_SEARCH_HISTORY);
  }

  async clearSearchHistory(businessId: number, dataType?: string): Promise<boolean> {
    if (dataType) {
      this.logger.debug(`Clearing search history for business ${businessId}, type ${dataType}`);
      return await this.delete(this.generateKey('search_history', businessId, dataType));
    } else {
      this.logger.warn(`Cannot clear all search history for business ${businessId} without dataType`);
      return false;
    }
  }

  /**
   * Search results operations
   */
  async getSearchResults(businessId: number, dataTypes: string[]): Promise<CacheResult<SearchResultsData> | null> {
    for (const dataType of dataTypes) {
      const result = await this.get<SearchResultsData>(this.generateKey('search_results', businessId, dataType));
      if (result.data) {
        this.logger.debug(`Found cached search results for business ${businessId}, type ${dataType}`);
        return result;
      }
    }
    
    this.logger.debug(`No cached search results found for business ${businessId}`);
    return null;
  }

  async setSearchResults(businessId: number, data: SearchResultsData, ttl?: number): Promise<boolean[]> {
    const results: boolean[] = [];
    
    for (const dataType of data.data_types) {
      const success = await this.set(this.generateKey('search_results', businessId, data, dataType), ttl);
      results.push(success);
    }
    
    this.logger.debug(`Cached search results for business ${businessId}, types: ${data.data_types.join(', ')}`);
    return results;
  }

  async invalidateSearchResults(businessId: number, dataType?: string): Promise<boolean> {
    if (dataType) {
      this.logger.debug(`Invalidating search results for business ${businessId}, type ${dataType}`);
      return await this.delete(this.generateKey('search_results', businessId, dataType));
    } else {
      this.logger.warn(`Cannot invalidate all search results for business ${businessId} without dataType`);
      return false;
    }
  }

  /**
   * Query-specific caching
   */
  async getQueryResults(businessId: number, query: string): Promise<CacheResult<any>> {
    this.logger.debug(`Getting cached query results for business ${businessId}: "${query.substring(0, 50)}..."`);
    return await this.get(this.generateKey('search_query', businessId, query));
  }

  async setQueryResults(businessId: number, query: string, results: any, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching query results for business ${businessId}: "${query.substring(0, 50)}..."`);
    return await this.set(this.generateKey('search_query', businessId, results, query), ttl);
  }

  async invalidateQueryResults(businessId: number, query?: string): Promise<boolean> {
    if (query) {
      this.logger.debug(`Invalidating query results for business ${businessId}: "${query.substring(0, 50)}..."`);
      return await this.delete(this.generateKey('search_query', businessId, query));
    } else {
      this.logger.warn(`Cannot invalidate all query results for business ${businessId} without specific query`);
      return false;
    }
  }

  /**
   * Search analytics and patterns
   */
  async getPopularQueries(businessId: number, limit: number = 10): Promise<Array<{ query: string; count: number }>> {
    // This would require more complex analytics tracking
    // For now, return empty array
    this.logger.debug(`Getting popular queries for business ${businessId} (not implemented)`);
    return [];
  }

  async trackQuery(businessId: number, query: string): Promise<boolean> {
    // Simple query tracking - could be enhanced with proper analytics
    const key = `query_track:${businessId}:${this.hashString(query)}`;
    
    try {
      // This would increment a counter in a real implementation
      // For now, just cache the query with timestamp
      const trackingData = {
        query,
        last_searched: new Date().toISOString(),
        business_id: businessId
      };
      
      return await this.set(this.generateKey('query_track', businessId, trackingData, query), config.CACHE_TTL_LONG);
    } catch (error) {
      this.logger.error(`Error tracking query for business ${businessId}`, error);
      return false;
    }
  }

  /**
   * Cache warming for search
   */
  // async warmSearchCache(businessId: number, query: string, fetchFunction: () => Promise<any>, ttl?: number): Promise<any> {
  //   const key = this.generateKey('search_query', businessId, query);
  //   return await this.warmCache(key, fetchFunction, ttl);
  // }

  /**
   * Batch operations
   */
  async getMultipleQueries(businessId: number, queries: string[]): Promise<Array<CacheResult<any>>> {
    this.logger.debug(`Getting ${queries.length} cached queries for business ${businessId}`);
    const keys = queries.map(q => `search_query:${businessId}:${this.hashString(q)}`);
    return await this.mget(keys);
  }

  async setMultipleQueries(businessId: number, queryResults: Array<{ query: string; results: any }>, ttl?: number): Promise<boolean[]> {
    this.logger.debug(`Caching ${queryResults.length} query results for business ${businessId}`);
    const entries = queryResults.map(qr => ({
      key: `search_query:${businessId}:${this.hashString(qr.query)}`,
      data: qr.results,
      ttl
    }));
    return await this.mset(entries);
  }
}

// Export singleton instance
export const searchCacheService = new SearchCacheService();


