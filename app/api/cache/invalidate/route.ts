import { NextRequest, NextResponse } from 'next/server';
import { cacheService } from '@/app/services/cache';
import { ApiResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core';

const logger = getLogger('CacheInvalidateAPI');

export async function POST(request: NextRequest) {
  try {
    const { businessId, type, productId } = await request.json();

    if (!businessId) {
      return NextResponse.json(
        ApiResponse.error('businessId is required'), 
        { status: 400 }
      );
    }

    logger.info(`Invalidating cache for business ${businessId}, type: ${type}, productId: ${productId}`);

    let success = false;

    switch (type) {
      case 'products':
        success = await cacheService.invalidateProducts(businessId);
        break;
      
      case 'product':
        if (!productId) {
          return NextResponse.json(
            ApiResponse.error('productId is required for product cache invalidation'), 
            { status: 400 }
          );
        }
        success = await cacheService.invalidateProduct(productId);
        break;
      
      case 'search':
        // For search history, we need a dataType parameter
        const { dataType } = await request.json();
        if (dataType) {
          success = await cacheService.invalidateSearchHistory(businessId, dataType);
        } else {
          logger.warn('dataType not provided for search cache invalidation');
          success = false;
        }
        break;
      
      default:
        return NextResponse.json(
          ApiResponse.error('Invalid cache type. Use: products, product, or search'), 
          { status: 400 }
        );
    }

    if (success) {
      return NextResponse.json(
        ApiResponse.success({ message: 'Cache invalidated successfully' })
      );
    } else {
      return NextResponse.json(
        ApiResponse.error('Failed to invalidate cache'), 
        { status: 500 }
      );
    }

  } catch (error) {
    logger.error('Error invalidating cache', error);
    return NextResponse.json(
      ApiResponse.error('Failed to invalidate cache', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    if (action === 'health') {
      const isHealthy = await cacheService.isHealthy();
      
      return NextResponse.json(
        ApiResponse.success({ 
          healthy: isHealthy,
          status: isHealthy ? 'Cache service is healthy' : 'Cache service is unhealthy'
        })
      );
    }

    if (action === 'stats') {
      const stats = await cacheService.getStats();
      
      return NextResponse.json(
        ApiResponse.success({ stats })
      );
    }

    return NextResponse.json(
      ApiResponse.error('Invalid action. Use: health or stats'), 
      { status: 400 }
    );

  } catch (error) {
    logger.error('Error getting cache info', error);
    return NextResponse.json(
      ApiResponse.error('Failed to get cache info', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
