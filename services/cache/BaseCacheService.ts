/**
 * Abstract Base Cache Service
 * Provides common Redis operations and patterns for all cache implementations
 */

import { getLogger } from '@/app/core';
import { config } from '@/app/core/config';

export interface CacheOptions {
  ttl?: number; // Time to live in seconds
  prefix?: string;
}

export interface CacheResult<T> {
  data: T | null;
  cached: boolean;
  timestamp?: string;
}

export abstract class BaseCacheService {
  protected redisUrl: string;
  protected redisToken: string;
  protected headers: Record<string, string>;
  protected logger: ReturnType<typeof getLogger>;
  protected keyPrefix: string;

  constructor(keyPrefix: string) {
    this.keyPrefix = keyPrefix;
    this.logger = getLogger(`${keyPrefix}CacheService`);
    
    this.redisUrl = config.UPSTASH_REDIS_REST_URL;
    this.redisToken = config.UPSTASH_REDIS_REST_TOKEN;

    if (!this.redisUrl || !this.redisToken) {
      this.logger.warn('Upstash Redis configuration missing - cache operations will be disabled');
      this.logger.warn('Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN environment variables');
    }

    this.headers = {
      'Authorization': `Bearer ${this.redisToken || 'missing'}`,
      'Content-Type': 'application/json',
    };

    this.logger.info(`${keyPrefix} cache service initialized ${this.isConfigured() ? 'with Redis' : 'WITHOUT Redis (disabled)'}`);
  }

  /**
   * Check if Redis is properly configured
   */
  private isConfigured(): boolean {
    return !!(this.redisUrl && this.redisToken);
  }

  /**
   * Abstract methods that child classes must implement
   */
  protected abstract generateKey(...args: any[]): string;
  protected abstract getDefaultTTL(): number;

  /**
   * Generic Redis operations
   */
  protected async redisGet(key: string): Promise<any> {
    if (!this.isConfigured()) {
      this.logger.debug(`Cache disabled - skipping GET for key ${key}`);
      return null;
    }

    try {
      const response = await fetch(`${this.redisUrl}/get/${key}`, {
        method: 'GET',
        headers: this.headers,
      });

      if (!response.ok) {
        if (response.status === 404) {
          return null; // Key not found
        }
        throw new Error(`Redis GET error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.result ? JSON.parse(data.result) : null;
    } catch (error) {
      this.logger.error(`Error getting cache key ${key}`, error);
      return null;
    }
  }

  protected async redisSet(key: string, value: any, ttl?: number): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.debug(`Cache disabled - skipping SET for key ${key}`);
      return false;
    }

    try {
      const body: any = {
        value: JSON.stringify(value),
      };

      // Build URL with TTL parameter if specified
      let url = `${this.redisUrl}/set/${key}`;
      if (ttl !== undefined && ttl !== null) {
        url += `?ex=${ttl}`;
        this.logger.debug(`Setting TTL for key ${key}: ${ttl} seconds`);
      } else {
        this.logger.debug(`No TTL specified for key ${key} - will be persistent`);
      }

      this.logger.debug(`Making Redis SET request to: ${url}`);

      const response = await fetch(url, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorText = await response.text();
        this.logger.error(`Redis SET failed - Status: ${response.status}, Response: ${errorText}`);
        throw new Error(`Redis SET error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      this.logger.debug(`Redis SET successful for key: ${key}`);
      return true;
    } catch (error) {
      this.logger.error(`Error setting cache key ${key}`, error);
      return false;
    }
  }

  protected async redisDel(key: string): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.debug(`Cache disabled - skipping DEL for key ${key}`);
      return false;
    }

    try {
      const response = await fetch(`${this.redisUrl}/del/${key}`, {
        method: 'POST',
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Redis DEL error: ${response.status} ${response.statusText}`);
      }

      return true;
    } catch (error) {
      this.logger.error(`Error deleting cache key ${key}`, error);
      return false;
    }
  }

  protected async redisExists(key: string): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.debug(`Cache disabled - skipping EXISTS for key ${key}`);
      return false;
    }

    try {
      const response = await fetch(`${this.redisUrl}/exists/${key}`, {
        method: 'GET',
        headers: this.headers,
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      return data.result === 1;
    } catch (error) {
      this.logger.error(`Error checking cache key existence ${key}`, error);
      return false;
    }
  }

  protected async redisTTL(key: string): Promise<number> {
    if (!this.isConfigured()) {
      this.logger.debug(`Cache disabled - skipping TTL for key ${key}`);
      return -1;
    }

    try {
      const response = await fetch(`${this.redisUrl}/ttl/${key}`, {
        method: 'GET',
        headers: this.headers,
      });

      if (!response.ok) {
        return -1;
      }

      const data = await response.json();
      return data.result || -1;
    } catch (error) {
      this.logger.error(`Error getting TTL for key ${key}`, error);
      return -1;
    }
  }

  /**
   * High-level cache operations
   */
  async get<T>(...args: any[]): Promise<CacheResult<T>> {
    const fullKey = this.generateKey(...args);
    const rawData = await this.redisGet(fullKey);
    
    if (rawData) {
      this.logger.debug(`Cache hit for key: ${args.join(':')}`);
      
      // Handle different cache data structures
      let data: T;
      let timestamp: string | undefined;
      
      if (rawData.data) {
        // New structure: { data: {...}, cached_at: "...", key: "..." }
        data = rawData.data;
        timestamp = rawData.cached_at;
      } else if (rawData.value) {
        // Redis wrapper structure: { value: "json_string", ex: number }
        try {
          const parsedValue = JSON.parse(rawData.value);
          if (parsedValue.data) {
            // Nested structure: { data: {...}, cached_at: "...", key: "..." }
            data = parsedValue.data;
            timestamp = parsedValue.cached_at;
          } else {
            // Direct data structure
            data = parsedValue;
          }
        } catch (parseError) {
          this.logger.error(`Failed to parse cached data for key: ${args.join(':')}`, parseError);
          return {
            data: null,
            cached: false
          };
        }
      } else {
        // Direct data structure
        data = rawData;
      }
      
      return {
        data,
        cached: true,
        timestamp
      };
    }
    
    this.logger.debug(`Cache miss for key: ${args.join(':')}`);
    return {
      data: null,
      cached: false
    };
  }

  async set<T>(...args: any[]): Promise<boolean> {
    // Expected patterns:
    // set(type, businessId, data) 
    // set(type, businessId, data, ttl)
    // set(type, businessId, productId, data)
    // set(type, businessId, productId, data, ttl)
    
    if (args.length < 3) {
      throw new Error('set() requires at least 3 arguments: type, identifier(s), and data');
    }

    let data: T;
    let ttl = this.getDefaultTTL();
    let keyArgs: any[];

    // Check if last argument is TTL (number)
    const lastArg = args[args.length - 1];
    if (typeof lastArg === 'number') {
      ttl = lastArg;
      data = args[args.length - 2];
      keyArgs = args.slice(0, -2); // Everything except data and ttl
    } else {
      data = lastArg;
      keyArgs = args.slice(0, -1); // Everything except data
    }

    const fullKey = this.generateKey(...keyArgs);
    const cacheData = {
      data,
      cached_at: new Date().toISOString(),
      key: fullKey
    };

    const success = await this.redisSet(fullKey, cacheData, ttl);
    
    if (success) {
      this.logger.debug(`Successfully cached data for key: ${keyArgs.join(':')} with TTL: ${ttl}s`);
    } else if (this.isConfigured()) {
      // Only log as error if Redis is configured but failed
      this.logger.error(`Failed to cache data for key: ${keyArgs.join(':')}`);
    } else {
      // Just debug log if Redis is not configured
      this.logger.debug(`Cache disabled - could not cache data for key: ${keyArgs.join(':')}`);
    }
    
    return success;
  }

  async delete(...args: any[]): Promise<boolean> {
    const fullKey = this.generateKey(...args);
    const success = await this.redisDel(fullKey);
    
    if (success) {
      this.logger.debug(`Successfully deleted cache for key: ${args.join(':')}`);
    }
    
    return success;
  }

  async exists(...args: any[]): Promise<boolean> {
    const fullKey = this.generateKey(...args);
    return await this.redisExists(fullKey);
  }

  async getTTL(...args: any[]): Promise<number> {
    const fullKey = this.generateKey(...args);
    return await this.redisTTL(fullKey);
  }

  /**
   * Test TTL functionality
   */
  async testTTL(): Promise<boolean> {
    if (!this.isConfigured()) {
      this.logger.warn('Cannot test TTL - Redis not configured');
      return false;
    }

    try {
      const testKey = `ttl_test_${this.keyPrefix}_${Date.now()}`;
      const testValue = { test: true, timestamp: new Date().toISOString() };
      const testTTL = 10; // 10 seconds

      this.logger.info(`Testing TTL functionality with key: ${testKey}, TTL: ${testTTL}s`);

      // Set key with TTL
      const setResult = await this.redisSet(testKey, testValue, testTTL);
      if (!setResult) {
        this.logger.error('Failed to set test key with TTL');
        return false;
      }

      // Check TTL immediately
      const ttlResult = await this.redisTTL(testKey);
      this.logger.info(`TTL check result: ${ttlResult} seconds`);

      if (ttlResult <= 0) {
        this.logger.error(`TTL not set correctly. Expected > 0, got: ${ttlResult}`);
        return false;
      }

      // Clean up
      await this.redisDel(testKey);
      this.logger.info('TTL test completed successfully');
      return true;

    } catch (error) {
      this.logger.error('TTL test failed', error);
      return false;
    }
  }

  /**
   * Batch operations
   */
  async mget<T>(keys: string[]): Promise<Array<CacheResult<T>>> {
    const promises = keys.map(key => this.get<T>(key));
    return await Promise.all(promises);
  }

  async mset<T>(entries: Array<{ key: string; data: T; ttl?: number }>): Promise<boolean[]> {
    const promises = entries.map(entry => this.set(entry.key, entry.data, entry.ttl));
    return await Promise.all(promises);
  }

  async mdel(keys: string[]): Promise<boolean[]> {
    const promises = keys.map(key => this.delete(key));
    return await Promise.all(promises);
  }

  /**
   * Pattern-based operations (limited with REST API)
   */
  async deletePattern(pattern: string): Promise<boolean> {
    this.logger.warn(`Pattern deletion not supported with REST API: ${pattern}`);
    return false;
  }

  /**
   * Utility methods
   */
  async isHealthy(): Promise<boolean> {
    try {
      const testKey = `health_check_${this.keyPrefix}`;
      const testValue = { timestamp: new Date().toISOString() };
      
      const setResult = await this.set(testKey, testValue, 10); // 10 seconds TTL
      if (!setResult) return false;
      
      const getResult = await this.get(testKey);
      if (!getResult.data) return false;
      
      await this.delete(testKey);
      
      return true;
    } catch (error) {
      this.logger.error('Cache health check failed', error);
      return false;
    }
  }

  async getStats(): Promise<any> {
    try {
      const response = await fetch(`${this.redisUrl}/info`, {
        method: 'GET',
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Redis INFO error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      this.logger.error('Error getting cache stats', error);
      return null;
    }
  }

  /**
   * Cache warming utility (for use with pre-generated keys)
   */
  async warmCacheWithKey<T>(key: string, fetchFunction: () => Promise<T>, ttl?: number): Promise<T> {
    this.logger.info(`Warming cache for key: ${key}`);
    
    try {
      const data = await fetchFunction();
      
      // Use direct Redis operations since we have a pre-generated key
      const cacheData = {
        data,
        cached_at: new Date().toISOString(),
        key: key
      };
      
      await this.redisSet(key, cacheData, ttl || this.getDefaultTTL());
      return data;
    } catch (error) {
      this.logger.error(`Error warming cache for key: ${key}`, error);
      throw error;
    }
  }

  /**
   * Cache warming utility (for use with key generation arguments)
   */
  async warmCache<T>(fetchFunction: () => Promise<T>, ttl?: number, ...keyArgs: any[]): Promise<T> {
    const key = this.generateKey(...keyArgs);
    this.logger.info(`Warming cache for key: ${key}`);
    
    try {
      const data = await fetchFunction();
      
      if (ttl !== undefined) {
        await this.set(...keyArgs, data, ttl);
      } else {
        await this.set(...keyArgs, data);
      }
      
      return data;
    } catch (error) {
      this.logger.error(`Error warming cache for key: ${key}`, error);
      throw error;
    }
  }
}