/**
 * Products Cache Service
 * Specialized cache service for handling product-related data
 */

import { BaseCacheService, CacheResult } from './BaseCacheService';
import { config } from '@/app/core/config';

export interface ProductData {
  id: string;
  title: string;
  description?: string;
  price?: number;
  compare_at_price?: number;
  vendor?: string;
  type?: string;
  tags?: string[];
  images?: string[];
  variants?: any[];
  options?: any[];
  [key: string]: any;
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
    const [type, businessIdOrProductId, ...rest] = args;
    
    switch (type) {
      case 'products_list':
        return `products_list:business:${businessIdOrProductId}`;
      
      case 'product':
        const [cacheType = 'full'] = rest;
        return `product:${businessIdOrProductId}:${cacheType}`;
      
      case 'product_search':
        const [query] = rest;
        const queryHash = this.hashString(query);
        return `product_search:${businessIdOrProductId}:${queryHash}`;
      
      case 'inventory':
        return `inventory:${businessIdOrProductId}`;
      
      default:
        throw new Error(`Unknown product key type: ${type}`);
    }
  }

  protected getDefaultTTL(): number {
    return config.CACHE_TTL_PRODUCTS_LIST;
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
   * Products list operations
   */
  async getProductsList(businessId: number): Promise<CacheResult<ProductsListData>> {
    this.logger.debug(`Getting cached products list for business ${businessId}`);
    return await this.get<ProductsListData>(this.generateKey('products_list', businessId));
  }

  async setProductsList(businessId: number, data: ProductsListData, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching products list for business ${businessId}`);
    return await this.set(this.generateKey('products_list', businessId), data, ttl || config.CACHE_TTL_PRODUCTS_LIST);
  }

  async invalidateProductsList(businessId: number): Promise<boolean> {
    this.logger.debug(`Invalidating products list cache for business ${businessId}`);
    return await this.delete(this.generateKey('products_list', businessId));
  }

  /**
   * Individual product operations
   */
  async getProduct(productId: string, cacheType: 'full' | 'minimal' = 'full'): Promise<CacheResult<ProductData>> {
    this.logger.debug(`Getting cached product ${productId} (${cacheType})`);
    return await this.get<ProductData>(this.generateKey('product', productId, cacheType));
  }

  async setProduct(productId: string, data: ProductData, cacheType: 'full' | 'minimal' = 'full', ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching product ${productId} (${cacheType})`);
    return await this.set(this.generateKey('product', productId, cacheType), data, ttl || config.CACHE_TTL_PRODUCT_DETAIL);
  }

  async invalidateProduct(productId: string, cacheType?: 'full' | 'minimal'): Promise<boolean> {
    this.logger.debug(`Invalidating product cache ${productId}${cacheType ? ` (${cacheType})` : ''}`);
    
    if (cacheType) {
      return await this.delete(this.generateKey('product', productId, cacheType));
    } else {
      // Invalidate both full and minimal
      await this.delete(this.generateKey('product', productId, 'full'));
      await this.delete(this.generateKey('product', productId, 'minimal'));
      return true;
    }
  }

  async getMultipleProducts(productIds: string[], cacheType: 'full' | 'minimal' = 'full'): Promise<CacheResult<ProductData[]>> {
    this.logger.debug(`Getting multiple cached products (${cacheType})`);
    const results = await Promise.all(
      productIds.map(id => this.getProduct(id, cacheType))
    );
    
    const products = results.filter(r => r.data).map(r => r.data!);
    return {
      data: products,
      cached: products.length > 0
    };
  }

  /**
   * Product search operations
   */
  async getProductSearch(businessId: number, query: string): Promise<CacheResult<ProductSearchData>> {
    this.logger.debug(`Getting cached search results for business ${businessId}, query: ${query}`);
    return await this.get<ProductSearchData>(this.generateKey('product_search', businessId, query));
  }

  async setProductSearch(businessId: number, query: string, data: ProductSearchData, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching search results for business ${businessId}, query: ${query}`);
    return await this.set(this.generateKey('product_search', businessId, query), data, ttl || config.CACHE_TTL_PRODUCT_SEARCH);
  }

  /**
   * Inventory operations
   */
  async getInventory(businessId: number, productId: string): Promise<CacheResult<{ quantity: number }>> {
    this.logger.debug(`Getting cached inventory for product ${productId}`);
    return await this.get<{ quantity: number }>(this.generateKey('inventory', productId));
  }

  async setInventory(businessId: number, productId: string, quantity: number, ttl?: number): Promise<boolean> {
    this.logger.debug(`Caching inventory for product ${productId}`);
    return await this.set(this.generateKey('inventory', productId), { quantity }, ttl || config.CACHE_TTL_INVENTORY);
  }

  async invalidateInventory(businessId: number, productId: string): Promise<boolean> {
    this.logger.debug(`Invalidating inventory cache for product ${productId}`);
    return await this.delete(this.generateKey('inventory', productId));
  }

  /**
   * Bulk operations
   */
  async invalidateAllProductsForBusiness(businessId: number): Promise<boolean> {
    this.logger.debug(`Invalidating all product caches for business ${businessId}`);
    // This would require a pattern-based delete in Redis
    // For now, we'll just invalidate the products list
    return await this.invalidateProductsList(businessId);
  }

  /**
   * Cache warming utilities
   */
  async warmProductsListCache(
    businessId: number,
    fetchFunction: () => Promise<ProductsListData>,
    ttl?: number
  ): Promise<ProductsListData | null> {
    try {
      // Check if already cached
      const cached = await this.getProductsList(businessId);
      if (cached.data) {
        this.logger.debug(`Products list already cached for business ${businessId}`);
        return cached.data;
      }

      // Fetch and cache
      const data = await fetchFunction();
      await this.setProductsList(businessId, data, ttl);
      return data;
    } catch (error) {
      this.logger.error(`Failed to warm products list cache for business ${businessId}`, error);
      return null;
    }
  }

  async warmProductCache(
    productId: string,
    fetchFunction: () => Promise<ProductData>,
    cacheType: 'full' | 'minimal' = 'full',
    ttl?: number
  ): Promise<ProductData | null> {
    try {
      // Check if already cached
      const cached = await this.getProduct(productId, cacheType);
      if (cached.data) {
        this.logger.debug(`Product ${productId} already cached (${cacheType})`);
        return cached.data;
      }

      // Fetch and cache
      const data = await fetchFunction();
      await this.setProduct(productId, data, cacheType, ttl);
      return data;
    } catch (error) {
      this.logger.error(`Failed to warm product cache for ${productId}`, error);
      return null;
    }
  }
}

// Export singleton instance
export const productsCacheService = new ProductsCacheService();
