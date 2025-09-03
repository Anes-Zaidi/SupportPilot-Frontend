import { NextRequest, NextResponse } from 'next/server';
import { productsCacheService } from '@/app/services/cache';
import { getLogger } from '@/app/core';

const logger = getLogger('ProductsCacheInvalidationAPI');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { business_id, product_id, cache_type, action } = body;

    if (!business_id) {
      return NextResponse.json(
        { success: false, error: 'business_id is required' },
        { status: 400 }
      );
    }

    const businessIdNum = parseInt(business_id.toString());

    logger.info(`Cache invalidation request: ${action || 'invalidate'} for business ${business_id}`);

    let success = false;
    let message = '';

    switch (action) {
      case 'invalidate_all':
        success = await productsCacheService.invalidateAllProductsForBusiness(businessIdNum);
        message = `Invalidated all product cache for business ${business_id}`;
        break;

      case 'invalidate_products_list':
        success = await productsCacheService.invalidateProductsList(businessIdNum);
        message = `Invalidated products list cache for business ${business_id}`;
        break;

      case 'invalidate_product':
        if (!product_id) {
          return NextResponse.json(
            { success: false, error: 'product_id is required for product invalidation' },
            { status: 400 }
          );
        }
        success = await productsCacheService.invalidateProduct(product_id, cache_type);
        message = `Invalidated ${cache_type || 'all'} cache for product ${product_id}`;
        break;

      case 'invalidate_inventory':
        if (!product_id) {
          return NextResponse.json(
            { success: false, error: 'product_id is required for inventory invalidation' },
            { status: 400 }
          );
        }
        success = await productsCacheService.invalidateInventory(businessIdNum, product_id);
        message = `Invalidated inventory cache for product ${product_id} in business ${business_id}`;
        break;

      default:
        // Default to invalidating products list
        success = await productsCacheService.invalidateProductsList(businessIdNum);
        message = `Invalidated products list cache for business ${business_id}`;
        break;
    }

    if (success) {
      logger.info(`Cache invalidation successful: ${message}`);
      return NextResponse.json({
        success: true,
        message
      });
    } else {
      logger.warn(`Cache invalidation failed: ${message}`);
      return NextResponse.json({
        success: false,
        error: 'Cache invalidation failed'
      }, { status: 500 });
    }

  } catch (error) {
    logger.error('Cache invalidation error', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Cache invalidation failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('business_id');

    if (!businessId) {
      return NextResponse.json(
        { success: false, error: 'business_id is required' },
        { status: 400 }
      );
    }

    // Check cache health and return cache status
    const isHealthy = await productsCacheService.isHealthy();
    
    // Get some cache statistics if available
    const stats = await productsCacheService.getStats();

    return NextResponse.json({
      success: true,
      cache_healthy: isHealthy,
      stats: stats || null,
      available_actions: [
        'invalidate_all',
        'invalidate_products_list',
        'invalidate_product',
        'invalidate_inventory'
      ]
    });

  } catch (error) {
    logger.error('Cache status check error', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check cache status',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
