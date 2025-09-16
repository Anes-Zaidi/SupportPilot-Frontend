/**
 * API routes for individual API key management
 */

import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { v4 as uuidv4 } from 'uuid';
import { getLogger } from '@/app/core/logger';
import { getUserIdFromRequest } from '@/app/lib/auth/api-auth';

const logger = getLogger('API:ApiKeys');

// DELETE - Soft delete an API key
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string; keyId: string }> }
) {
  const { businessId, keyId } = await params;
  const userId = getUserIdFromRequest(request);
  
  if (!userId) {
    return NextResponse.json(
      { error: 'user_id is required' },
      { status: 400 }
    );
  }
  
  return deleteApiKey(request, businessId, keyId, userId);
}

async function deleteApiKey(
  request: NextRequest,
  businessId: string,
  keyId: string,
  userId: string
): Promise<NextResponse> {
  const requestId = uuidv4();
  const businessLogger = logger.child('DELETE', { businessId, requestId, userId });
  
  try {
    businessLogger.info('Deleting API key', { businessId, keyId, userId });

    if (!keyId || !businessId) {
      businessLogger.warn('Missing required parameters');
      return NextResponse.json(
        { error: 'Key ID and Business ID are required' },
        { status: 400 }
      );
    }

    // Soft delete the API key
    let result: any;
    try {
      result = await PrivateSupabaseClient
        .from('api_keys')
        .update({ 
          status: 'deleted',
          deleted_at: new Date().toISOString()
        })
        .eq('id', keyId)
        .eq('business_id', businessId)
        .eq('status', 'active')
        .select()
        .single();

      if (result.error) {
        businessLogger.error('Database update failed', result.error, {
          keyId,
          errorCode: result.error.code,
          errorMessage: result.error.message,
          errorDetails: result.error.details
        });
        return NextResponse.json(
          { error: 'Failed to delete API key' },
          { status: 500 }
        );
      }

      if (!result.data) {
        businessLogger.warn('API key not found or already deleted', { keyId });
        return NextResponse.json(
          { error: 'API key not found' },
          { status: 404 }
        );
      }
    } catch (dbError) {
      businessLogger.error('Database operation threw exception', dbError, { keyId });
      return NextResponse.json(
        { error: 'Database error occurred' },
        { status: 500 }
      );
    }

    businessLogger.info('API key deleted successfully', { 
      keyId,
      name: result.data.name
    });

    return NextResponse.json({ 
      success: true,
      message: 'API key deleted successfully' 
    });
  } catch (error) {
    businessLogger.error('Unexpected error during API key deletion', error, {
      errorMessage: error instanceof Error ? error.message : String(error),
      errorStack: error instanceof Error ? error.stack : undefined
    });
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
