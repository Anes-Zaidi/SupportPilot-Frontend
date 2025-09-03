/**
 * Integrations Cache Service
 * Specialized cache service for handling integration-related data
 */

import { BaseCacheService, CacheResult } from './BaseCacheService';
import { config } from '@/app/core/config';

export interface IntegrationData {
  id: number;
  business_id: number;
  platform: string;
  store_url?: string;
  api_version?: string;
  scopes?: string[];
  api_endpoint?: string;
  status: 'active' | 'inactive' | 'error';
  created_at: string;
  updated_at: string;
}

export interface IntegrationStatus {
  platform: string;
  connected: boolean;
  last_sync?: string;
  error?: string;
}

export class IntegrationsCacheService extends BaseCacheService {
  constructor() {
    super('Integrations');
  }

  protected generateKey(...args: any[]): string {
    const [type, businessId, ...rest] = args;
    
    switch (type) {
      case 'integration':
        const [platform] = rest;
        return `integration:${businessId}:${platform}`;
      
      case 'integrations_list':
        return `integrations:business:${businessId}`;
      
      case 'integration_status':
        const [platformForStatus] = rest;
        return `integration_status:${businessId}:${platformForStatus}`;
      
      case 'sync_status':
        const [platformForSync] = rest;
        return `sync_status:${businessId}:${platformForSync}`;
      
      default:
        throw new Error(`Unknown integration key type: ${type}`);
    }
  }

  protected getDefaultTTL(): number {
    return config.CACHE_TTL_LONG; // Integrations change less frequently
  }

  /**
   * Individual integration operations
   */
  async getIntegration(businessId: number, platform: string): Promise<CacheResult<IntegrationData>> {
    this.logger.debug(`Getting cached integration for business ${businessId}, platform ${platform}`);
    return await this.get<IntegrationData>(this.generateKey('integration', businessId, platform));
  }

  async setIntegration(businessId: number, platform: string, data: IntegrationData, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching integration for business ${businessId}, platform ${platform}`);
    return await this.set(this.generateKey('integration', businessId, data, platform), ttl);
  }

  async invalidateIntegration(businessId: number, platform: string): Promise<boolean> {
    this.logger.debug(`Invalidating integration cache for business ${businessId}, platform ${platform}`);
    
    // Also invalidate related caches
    await this.invalidateIntegrationStatus(businessId, platform);
    await this.invalidateSyncStatus(businessId, platform);
    await this.invalidateIntegrationsList(businessId);
    
    return await this.delete(this.generateKey('integration', businessId, platform));
  }

  /**
   * Integrations list operations
   */
  async getIntegrationsList(businessId: number): Promise<CacheResult<IntegrationData[]>> {
    this.logger.debug(`Getting cached integrations list for business ${businessId}`);
    return await this.get<IntegrationData[]>(this.generateKey('integrations_list', businessId));
  }

  async setIntegrationsList(businessId: number, integrations: IntegrationData[], ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching ${integrations.length} integrations for business ${businessId}`);
    return await this.set(this.generateKey('integrations_list', businessId, integrations), ttl);
  }

  async invalidateIntegrationsList(businessId: number): Promise<boolean> {
    this.logger.debug(`Invalidating integrations list cache for business ${businessId}`);
    return await this.delete(this.generateKey('integrations_list', businessId));
  }

  /**
   * Integration status operations
   */
  async getIntegrationStatus(businessId: number, platform: string): Promise<CacheResult<IntegrationStatus>> {
    this.logger.debug(`Getting cached integration status for business ${businessId}, platform ${platform}`);
    return await this.get<IntegrationStatus>(this.generateKey('integration_status', businessId, platform));
  }

  async setIntegrationStatus(businessId: number, platform: string, status: IntegrationStatus, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching integration status for business ${businessId}, platform ${platform}: ${status.connected ? 'connected' : 'disconnected'}`);
    return await this.set(this.generateKey('integration_status', businessId, status, platform), ttl || 300); // 5 minutes for status
  }

  async invalidateIntegrationStatus(businessId: number, platform: string): Promise<boolean> {
    this.logger.debug(`Invalidating integration status cache for business ${businessId}, platform ${platform}`);
    return await this.delete(this.generateKey('integration_status', businessId, platform));
  }

  /**
   * Sync status operations
   */
  async getSyncStatus(businessId: number, platform: string): Promise<CacheResult<{ last_sync: string; status: 'success' | 'error' | 'pending'; message?: string }>> {
    this.logger.debug(`Getting cached sync status for business ${businessId}, platform ${platform}`);
    return await this.get(this.generateKey('sync_status', businessId, platform));
  }

  async setSyncStatus(businessId: number, platform: string, syncData: { last_sync: string; status: 'success' | 'error' | 'pending'; message?: string }, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching sync status for business ${businessId}, platform ${platform}: ${syncData.status}`);
    return await this.set(this.generateKey('sync_status', businessId, syncData, platform), ttl || 600); // 10 minutes for sync status
  }

  async invalidateSyncStatus(businessId: number, platform: string): Promise<boolean> {
    this.logger.debug(`Invalidating sync status cache for business ${businessId}, platform ${platform}`);
    return await this.delete(this.generateKey('sync_status', businessId, platform));
  }

  /**
   * Platform-specific operations
   */
  async getShopifyIntegration(businessId: number): Promise<CacheResult<IntegrationData>> {
    return await this.getIntegration(businessId, 'shopify');
  }

  async setShopifyIntegration(businessId: number, data: IntegrationData, ttl?: number): Promise<boolean> {
    return await this.setIntegration(businessId, 'shopify', data, ttl);
  }

  async getWooCommerceIntegration(businessId: number): Promise<CacheResult<IntegrationData>> {
    return await this.getIntegration(businessId, 'woocommerce');
  }

  async setWooCommerceIntegration(businessId: number, data: IntegrationData, ttl?: number): Promise<boolean> {
    return await this.setIntegration(businessId, 'woocommerce', data, ttl);
  }

  /**
   * Business-wide operations
   */
  async invalidateAllIntegrationsForBusiness(businessId: number): Promise<boolean> {
    this.logger.info(`Invalidating all integration cache for business ${businessId}`);
    
    const platforms = ['shopify', 'woocommerce', 'youcan']; // From your config
    let success = true;
    
    // Invalidate each platform
    for (const platform of platforms) {
      const result = await this.invalidateIntegration(businessId, platform);
      if (!result) success = false;
    }
    
    // Invalidate list
    const listResult = await this.invalidateIntegrationsList(businessId);
    if (!listResult) success = false;
    
    return success;
  }

  /**
   * Batch operations
   */
  async getMultipleIntegrations(businessId: number, platforms: string[]): Promise<Array<CacheResult<IntegrationData>>> {
    this.logger.debug(`Getting ${platforms.length} cached integrations for business ${businessId}`);
    const keys = platforms.map(platform => this.generateKey('integration', businessId, platform));
    return await this.mget<IntegrationData>(keys);
  }

  async setMultipleIntegrations(businessId: number, integrations: Array<{ platform: string; data: IntegrationData }>, ttl?: number): Promise<boolean[]> {
    this.logger.debug(`Caching ${integrations.length} integrations for business ${businessId}`);
    const entries = integrations.map(integration => ({
      key: this.generateKey('integration', businessId, integration.platform),
      data: integration.data,
      ttl
    }));
    return await this.mset(entries);
  }

  /**
   * Cache warming for integrations
   */
  // async warmIntegrationCache(businessId: number, platform: string, fetchFunction: () => Promise<IntegrationData>, ttl?: number): Promise<IntegrationData> {
  //   const key = this.generateKey('integration', businessId, platform);
  //   return await this.warmCache(key, fetchFunction, ttl);
  // }

  // async warmIntegrationsListCache(businessId: number, fetchFunction: () => Promise<IntegrationData[]>, ttl?: number): Promise<IntegrationData[]> {
  //   const key = this.generateKey('integrations_list', businessId);
  //   return await this.warmCache(fetchFunction, ttl, key);
  // }

  /**
   * Health check for integrations
   */
  async checkIntegrationsHealth(businessId: number): Promise<{ [platform: string]: boolean }> {
    const platforms = ['shopify', 'woocommerce', 'youcan'];
    const health: { [platform: string]: boolean } = {};
    
    for (const platform of platforms) {
      const statusResult = await this.getIntegrationStatus(businessId, platform);
      health[platform] = statusResult.data?.connected || false;
    }
    
    return health;
  }
}

// Export singleton instance
export const integrationsCacheService = new IntegrationsCacheService();


