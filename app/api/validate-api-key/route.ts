/**
 * API key validation endpoint for external services (like FastAPI backend)
 */

import { NextRequest, NextResponse } from 'next/server';
import { encryptionService } from '@/services/encryption';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';

export interface ValidateApiKeyRequest {
  apiKey: string;
}

export interface ValidateApiKeyResponse {
  business_id: string;
  permissions: string[];
  status: string;
}

// POST - Validate an API key
export async function POST(request: NextRequest) {
  try {
    const body: ValidateApiKeyRequest = await request.json();
    
    if (!body.apiKey) {
      return NextResponse.json(
        { error: 'API key is required' },
        { status: 400 }
      );
    }

    // Decrypt to get business ID
    let businessId: string;
    try {
      businessId = encryptionService.decryptApiKey(body.apiKey);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid API key format' },
        { status: 401 }
      );
    }

    // Verify the key exists in database and is active
    const keyHash = encryptionService.hashApiKey(body.apiKey);
    
    const { data, error } = await PrivateSupabaseClient
      .from('api_keys')
      .select('business_id, status, permissions')
      .eq('key_hash', keyHash)
      .eq('status', 'active')
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: 'Invalid or inactive API key' },
        { status: 401 }
      );
    }

    // Update last_used timestamp
    await PrivateSupabaseClient
      .from('api_keys')
      .update({ last_used: new Date().toISOString() })
      .eq('key_hash', keyHash);

    const response: ValidateApiKeyResponse = {
      business_id: businessId,
      permissions: data.permissions || [],
      status: 'valid',
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('API Key validation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
