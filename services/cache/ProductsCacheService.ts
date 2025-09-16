/**
 * Products Cache Service
 * Specialized cache service for handling product-related data
 */

import { BaseCacheService, CacheResult } from './BaseCacheService';
import { config } from '@/app/core/config';

export interface ProductData {
  id: string;
  title: string;
  image?: string;
  variants: Array<{
    id: string;
    title: string;
    price: string;
    inventory_quantity: number;
  }>;
  inventory: number;
  price_range: {
    min: number;
    max: number;
    currency: string;
  };
}

export interface ProductsListData {
  products: ProductData[];
  total: number;
  business_id: number;
}

export interface ProductSearchData {
  query: string;
  results: ProductData[];
  business_id: number;
}

export class ProductsCacheService extends BaseCacheService {
  constructor() {
    super('Products');
  }

  protected generateKey(...args: any[]): string {
    const [type, businessId, ...rest] = args;
    
    switch (type) {
      case 'products_list':
        return `products:business:${businessId}`;
      
      case 'product_detail':
        const [productId, cacheType = 'full'] = rest;
        return `product:${cacheType}:${productId}`;
      
      case 'product_search':
        const [query] = rest;
        const queryHash = this.hashString(query);
        return `product_search:${businessId}:${queryHash}`;
      
      case 'inventory':
        const [inventoryProductId] = rest;
        return `inventory:${businessId}:${inventoryProductId}`;
      
      default:
        throw new Error(`Unknown key type: ${type}`);
    }
  }

  protected getDefaultTTL(): number {
    return config.CACHE_TTL_DEFAULT;
  }

  /**
   * Get TTL for specific cache operations
   */
  private getTTLForOperation(operation: string): number {
    switch (operation) {
      case 'products_list':
        return config.CACHE_TTL_PRODUCTS_LIST;
      case 'product_search':
        return config.CACHE_TTL_PRODUCT_SEARCH;
      case 'product_detail':
        return config.CACHE_TTL_PRODUCT_DETAIL;
      default:
        return this.getDefaultTTL();
    }
  }

  private hashString(str: string): string {
    // Simple hash function for cache keys
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(36);
  }

  /**
   * Products list operations
   */
  async getProductsList(businessId: number): Promise<CacheResult<ProductsListData>> {
    this.logger.debug(`Getting cached products list for business ${businessId}`);
    return await this.get<ProductsListData>('products_list', businessId);
  }

  async setProductsList(businessId: number, data: ProductsListData, ttl?: number): Promise<boolean> {
    this.logger.info(`Caching ${data.products.length} products for business ${businessId}`);
    const cacheTTL = ttl ?? this.getTTLForOperation('products_list');
    return await this.set('products_list', businessId, data, cacheTTL);
  }

  async invalidateProductsList(businessId: number): Promise<boolean> {
    this.logger.debug(`Invalidating products list cache for business ${businessId}`);
    return await this.delete('products_list', businessId);
  }

  /**
   * Individual product operations
   */
  async getProduct(productId: string, cacheType: 'full' | 'minimal' = 'full'): Promise<CacheResult<ProductData>> {
    this.logger.debug(`Getting cached product ${productId} (${cacheType})`);
    const key = this.generateKey('product_detail', null, productId, cacheType);
    return await this.get<ProductData>(key);
  }

  async setProduct(productId: string, data: ProductData, cacheType: 'full' | 'minimal' = 'full', ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching product ${productId} (${cacheType})`);
    const cacheTTL = ttl ?? this.getTTLForOperation('product_detail');
    return await this.set('product_detail', null, productId, cacheType, data, cacheTTL);
  }

  async invalidateProduct(productId: string, cacheType?: 'full' | 'minimal'): Promise<boolean> {
    if (cacheType) {
      this.logger.debug(`Invalidating ${cacheType} cache for product ${productId}`);
      const key = this.generateKey('product_detail', null, productId, cacheType);
      return await this.delete(key);
    } else {
      // Invalidate both cache types
      this.logger.debug(`Invalidating all cache for product ${productId}`);
      const fullKey = this.generateKey('product_detail', null, productId, 'full');
      const minimalKey = this.generateKey('product_detail', null, productId, 'minimal');
      const fullResult = await this.delete(fullKey);
      const minimalResult = await this.delete(minimalKey);
      return fullResult && minimalResult;
    }
  }

  /**
   * Product search operations
   */
  async getProductSearch(businessId: number, query: string): Promise<CacheResult<ProductSearchData>> {
    this.logger.debug(`Getting cached product search for business ${businessId}: "${query.substring(0, 50)}..."`);
    const key = this.generateKey('product_search', businessId, query);
    return await this.get<ProductSearchData>(key);
  }

  async setProductSearch(businessId: number, query: string, data: ProductSearchData, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching product search for business ${businessId}: "${query.substring(0, 50)}..."`);
    const cacheTTL = ttl ?? this.getTTLForOperation('product_search');
    return await this.set('product_search', businessId, query, data, cacheTTL);
  }

  async invalidateProductSearch(businessId: number, query?: string): Promise<boolean> {
    if (query) {
      this.logger.debug(`Invalidating specific product search cache for business ${businessId}`);
      const key = this.generateKey('product_search', businessId, query);
      return await this.delete(key);
    } else {
      // Pattern deletion not supported with REST API
      this.logger.warn(`Cannot invalidate all product searches for business ${businessId} without specific query`);
      return false;
    }
  }

  /**
   * Inventory operations
   */
  async getInventory(businessId: number, productId: string): Promise<CacheResult<{ quantity: number; updated_at: string }>> {
    this.logger.debug(`Getting cached inventory for product ${productId} in business ${businessId}`);
    const key = this.generateKey('inventory', businessId, productId);
    return await this.get<{ quantity: number; updated_at: string }>(key);
  }

  async setInventory(businessId: number, productId: string, quantity: number, ttl?: number): Promise<boolean> {
    const data = {
      quantity,
      updated_at: new Date().toISOString()
    };
    
    this.logger.debug(`Caching inventory for product ${productId} in business ${businessId}: ${quantity}`);
    const finalTtl = ttl || 300; // 5 minutes default for inventory
    return await this.set('inventory', businessId, productId, data, finalTtl);
  }

  async invalidateInventory(businessId: number, productId?: string): Promise<boolean> {
    if (productId) {
      this.logger.debug(`Invalidating inventory cache for product ${productId} in business ${businessId}`);
      const key = this.generateKey('inventory', businessId, productId);
      return await this.delete(key);
    } else {
      // Would need pattern deletion
      this.logger.warn(`Cannot invalidate all inventory for business ${businessId} without product ID`);
      return false;
    }
  }

  /**
   * Batch operations for products
   */
  async getMultipleProducts(productIds: string[], cacheType: 'full' | 'minimal' = 'full'): Promise<Array<CacheResult<ProductData>>> {
    this.logger.debug(`Getting ${productIds.length} cached products (${cacheType})`);
    const keys = productIds.map(id => this.generateKey('product_detail', null, id, cacheType));
    return await this.mget<ProductData>(keys);
  }

  async setMultipleProducts(products: Array<{ id: string; data: ProductData }>, cacheType: 'full' | 'minimal' = 'full', ttl?: number): Promise<boolean[]> {
    this.logger.debug(`Caching ${products.length} products (${cacheType})`);
    const entries = products.map(p => ({
      key: this.generateKey('product_detail', null, p.id, cacheType),
      data: p.data,
      ttl
    }));
    return await this.mset(entries);
  }

  /**
   * Business-specific operations
   */
  async invalidateAllProductsForBusiness(businessId: number): Promise<boolean> {
    this.logger.info(`Invalidating all product cache for business ${businessId}`);
    
    // Only invalidate the products list for now
    // Individual products and searches would need pattern matching
    const success = await this.invalidateProductsList(businessId);
    
    if (success) {
      this.logger.info(`Successfully invalidated product cache for business ${businessId}`);
    }
    
    return success;
  }

  /**
   * Cache warming for products
   */
  async warmProductsListCache(businessId: number, fetchFunction: () => Promise<ProductsListData>, ttl?: number): Promise<ProductsListData> {
    return await this.warmCache(fetchFunction, ttl, 'products_list', businessId);
  }

  async warmProductCache(productId: string, fetchFunction: () => Promise<ProductData>, cacheType: 'full' | 'minimal' = 'full', ttl?: number): Promise<ProductData> {
    return await this.warmCache(fetchFunction, ttl, 'product_detail', null, productId, cacheType);
  }
}

// Export singleton instance
export const productsCacheService = new ProductsCacheService();


