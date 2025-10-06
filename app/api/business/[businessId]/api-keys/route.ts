

import { NextRequest, NextResponse } from 'next/server';
import { encryptionService } from '@/services/encryption';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { v4 as uuidv4 } from 'uuid';
import { getLogger } from '@/app/core/logger';
import { getUserIdFromRequest } from '@/app/lib/auth/api-auth';

const logger = getLogger('API:ApiKeys');

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  encrypted_key?: string; // Double-encrypted key for client-side decryption
  key_preview: string;
  key_hash: string;
  permissions: string[];
  status: 'active' | 'inactive' | 'deleted';
  type: 'anon' | 'private';
  created_at: string;
  last_used?: string;
}

export interface CreateApiKeyRequest {
  name: string;
  permissions: string[];
  type: 'anon' | 'private';
}

// POST - Generate a new API key
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  const { businessId } = await params;
  const body = await request.json();
  const userId = getUserIdFromRequest(request, body);
  
  if (!userId) {
    return NextResponse.json(
      { error: 'user_id is required' },
      { status: 400 }
    );
  }
  
  return createApiKey(request, businessId, userId, body);
}

async function createApiKey(
  request: NextRequest,
  businessId: string,
  userId: string,
  body: CreateApiKeyRequest,
): Promise<NextResponse> {
  const requestId = uuidv4();
  const businessLogger = logger.child('POST', { businessId, requestId, userId: userId });
  
  try {
    businessLogger.info('Creating new API key', { businessId, userId: userId });
    businessLogger.debug('Request body received', { name: body.name, permissionsCount: body.permissions?.length });

    if (!body.name || !body.permissions || body.permissions.length === 0 || !businessId || !body.type) {
      businessLogger.warn('Invalid request parameters', { 
        hasName: !!body.name, 
        hasPermissions: !!body.permissions, 
        permissionsLength: body.permissions?.length,
        hasBusinessId: !!businessId,
        hasType: !!body.type,
        type: body.type
      });
      return NextResponse.json(
        { error: 'Name, permissions, and type are required' },
        { status: 400 }
      );
    }

    // Generate encrypted API key
    businessLogger.debug('Generating encrypted API key');
    let apiKey: string;
    let keyHash: string;
    let encryptedKey: string;
    
    try {
      apiKey = encryptionService.encryptBusinessId(businessId);
      keyHash = encryptionService.hashApiKey(apiKey);
      encryptedKey = encryptionService.doubleEncryptApiKey(apiKey);
      businessLogger.debug('API key generated successfully', { keyHashPreview: keyHash.substring(0, 8) + '...' });
    } catch (encryptionError) {
      businessLogger.error('Encryption service failed', encryptionError, { businessId });
      return NextResponse.json(
        { error: 'Failed to generate API key' },
        { status: 500 }
      );
    }

    // Create API key record
    const apiKeyData = {
      id: uuidv4(),
      name: body.name,
      key_hash: keyHash,
      encrypted_key: encryptedKey, // Store double-encrypted key
      business_id: businessId,
      permissions: body.permissions,
      type: body.type,
      status: 'active',
      created_by: userId,
      created_at: new Date().toISOString(),
    };

    businessLogger.debug('Inserting API key into database', { keyId: apiKeyData.id, name: body.name });

    // Insert into database
    let data: any;
    try {
      const result = await PrivateSupabaseClient
        .from('api_keys')
        .insert(apiKeyData)
        .select()
        .single();
        
      if (result.error) {
        businessLogger.error('Database insertion failed', result.error, { 
          keyId: apiKeyData.id,
          errorCode: result.error.code,
          errorMessage: result.error.message,
          errorDetails: result.error.details 
        });
        return NextResponse.json(
          { error: 'Failed to create API key' },
          { status: 500 }
        );
      }
      
      data = result.data;
    } catch (dbError) {
      businessLogger.error('Database operation threw exception', dbError, { keyId: apiKeyData.id });
      return NextResponse.json(
        { error: 'Database error occurred' },
        { status: 500 }
      );
    }

    businessLogger.info('API key created successfully', { 
      keyId: data.id, 
      name: data.name,
      permissions: body.permissions 
    });

    // Return the API key (only shown once)
    const response: ApiKey = {
      id: data.id,
      name: data.name,
      key: apiKey, // Send decrypted key (only shown once)
      encrypted_key: encryptedKey, // Also send encrypted key for future access
      key_preview: `ecom_${'•'.repeat(20)}...${keyHash.substring(0, 4)}`,
      key_hash: keyHash,
      permissions: body.permissions,
      type: body.type,
      status: 'active',
      created_at: data.created_at,
    };

    return NextResponse.json(response);
  } catch (error) {
    businessLogger.error('Unexpected error during API key creation', error, { 
      errorMessage: error instanceof Error ? error.message : String(error),
      errorStack: error instanceof Error ? error.stack : undefined
    });
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET - Fetch all API keys for a business
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  const { businessId } = await params;
  const userId = getUserIdFromRequest(request);
  
  if (!userId) {
    return NextResponse.json(
      { error: 'user_id is required' },
      { status: 400 }
    );
  }
  
  return getApiKeys(request, businessId, userId);
}

async function getApiKeys(
  request: NextRequest,
  businessId: string,
  userId: string  
): Promise<NextResponse> {
  const requestId = uuidv4();
  const businessLogger = logger.child('GET', { businessId, requestId, userId: userId });
  
  try {
    businessLogger.info('Fetching API keys', { businessId, userId: userId });

    if (!businessId) {
      businessLogger.warn('Missing business ID parameter');
      return NextResponse.json(
        { error: 'Business ID is required' },
        { status: 400 }
      );
    }

    // Fetch API keys from database
    let result: any;
    try {
      result = await PrivateSupabaseClient
        .from('api_keys')
        .select('*')
        .eq('business_id', businessId)
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (result.error) {
        businessLogger.error('Database query failed', result.error, {
          errorCode: result.error.code,
          errorMessage: result.error.message,
          errorDetails: result.error.details
        });
        return NextResponse.json(
          { error: 'Failed to fetch API keys' },
          { status: 500 }
        );
      }
    } catch (dbError) {
      businessLogger.error('Database operation threw exception', dbError);
      return NextResponse.json(
        { error: 'Database error occurred' },
        { status: 500 }
      );
    }

    // Transform data for frontend - send decrypted keys
    const apiKeys: ApiKey[] = (result.data || []).map((row: any) => {
      let decryptedKey = '';
      
      // Decrypt the key if encrypted_key exists
      if (row.encrypted_key) {
        try {
          decryptedKey = encryptionService.doubleDecryptApiKey(row.encrypted_key);
        } catch (error) {
          businessLogger.error('Failed to decrypt API key', error, { keyId: row.id });
          decryptedKey = 'Unable to decrypt key';
        }
      }
      
      return {
        id: row.id,
        name: row.name,
        key: decryptedKey, // Send decrypted key
        encrypted_key: row.encrypted_key, // Keep encrypted for reference
        key_preview: `ecom_${'•'.repeat(20)}...${row.key_hash.substring(0, 4)}`,
        key_hash: row.key_hash,
        permissions: row.permissions || [],
        type: row.type || 'private', // Default to private if type is not specified
        status: row.status,
        created_at: row.created_at,
        last_used: row.last_used,
      };
    });

    businessLogger.info('API keys fetched successfully', { 
      count: apiKeys.length,
      businessId 
    });
    
    return NextResponse.json(apiKeys);
  } catch (error) {
    businessLogger.error('Unexpected error during API keys fetch', error, {
      errorMessage: error instanceof Error ? error.message : String(error),
      errorStack: error instanceof Error ? error.stack : undefined
    });
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
