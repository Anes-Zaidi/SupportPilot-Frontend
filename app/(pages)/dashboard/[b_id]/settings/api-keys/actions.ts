"use server"

import { config } from "@/app/core/config";
import { getLogger } from "@/app/core";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { encryptionService } from "@/services/encryption";

const logger = getLogger("ApiKeysActions")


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
  


export const fetchApiKeys = async (business_id: string, user_id: string): Promise<ApiKey[]> => {
  try {
    logger.info('Fetching API keys', { business_id, user_id });

    if (!business_id) {
      logger.warn('Missing business ID parameter');
      throw new Error('Business ID is required');
    }

    // Fetch API keys from database
    const result = await PrivateSupabaseClient
      .from('api_keys')
      .select('*')
      .eq('business_id', business_id)
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (result.error) {
      logger.error('Database query failed', result.error, {
        errorCode: result.error.code,
        errorMessage: result.error.message,
        errorDetails: result.error.details
      });
      throw new Error('Failed to fetch API keys');
    }

    // Transform data for frontend - send decrypted keys
    const apiKeys: ApiKey[] = (result.data || []).map((row: any) => {
      let decryptedKey = '';
      
      // Decrypt the key if encrypted_key exists
      if (row.encrypted_key) {
        try {
          decryptedKey = encryptionService.doubleDecryptApiKey(row.encrypted_key);
        } catch (error) {
          logger.error('Failed to decrypt API key', error, { keyId: row.id });
          decryptedKey = 'Unable to decrypt key';
        }
      }
      
      return {
        id: row.id,
        name: row.name,
        key: decryptedKey,
        encrypted_key: row.encrypted_key,
        key_preview: `ecom_${'•'.repeat(20)}...${row.key_hash.substring(0, 4)}`,
        key_hash: row.key_hash,
        permissions: row.permissions || [],
        type: row.type || 'private',
        status: row.status,
        created_at: row.created_at,
        last_used: row.last_used,
      };
    });

    logger.info('API keys fetched successfully', { 
      count: apiKeys.length,
      business_id 
    });
    
    return apiKeys;
  } catch (error) {
    logger.error('Unexpected error during API keys fetch', error, {
      errorMessage: error instanceof Error ? error.message : String(error),
      errorStack: error instanceof Error ? error.stack : undefined
    });
    throw error;
  }
};

export const handleCreateKey = async (business_id: string, user_id: string, type: 'anon' | 'private' = 'private') => {
  
  try {
    // Generate a default name based on timestamp and type
    const typeLabel = type === 'anon' ? 'Anonymous' : 'Private';
    const defaultName = `${typeLabel} API Key ${new Date().toLocaleDateString()}`;
    
    const response = await fetch(`${config.BACKEND_URL}/api/v1/encryption/generate-api-key`, {
    // const response = await fetch(`https://bdd04e5dca08.ngrok-free.app/api/v1/encryption/generate-api-key`, { 
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-authorization' : config.ENCRYPTION_AUTH_TOKEN
      },
      body: JSON.stringify({
        key_name: defaultName,
        workspace_id : business_id,
        user_id: user_id,
        type: type
      }),
    });
    
    if (!response.ok) { 
      throw new Error('Failed to create API key');
    }
    
    const body = await response.json();
    
    // Show the full API key in a modal or alert (only shown once)
    if (body.content.api_key) {
      alert(`API Key created successfully!\n\nKey: ${body.content.api_key}\n\nIMPORTANT: This is the only time you'll see the full key. Please save it securely.`);
    }
    
  } catch (error) {
    logger.error('Error creating API key:', error);
  }
};
export const handleDeleteKey = async (business_id: string, user_id: string, refreshKeys: () => Promise<void>, keyId: string) => {
  
  try {
    logger.info('Deleting API key', { business_id, keyId, user_id });

    if (!keyId || !business_id) {
      logger.warn('Missing required parameters');
      alert('Missing required parameters');
      return;
    }

    // delete the API key
    const result = await PrivateSupabaseClient
      .from('api_keys')
      .delete()
      .eq('id', keyId)
      .eq('business_id', business_id)
      .single();

    if (result.error) {
      logger.error('Database update failed', result.error, {
        keyId,
        errorCode: result.error.code,
        errorMessage: result.error.message,
        errorDetails: result.error.details
      });
      alert('Failed to delete API key');
      return;
    }

    if (!result.data) {
      logger.warn('API key not found or already deleted', { keyId });
      alert('API key not found');
      return;
    }

    logger.info('API key deleted successfully', { 
      keyId,
    });
    
    // Refresh the list
    await refreshKeys();
  } catch (error) {
    logger.error('Unexpected error during API key deletion', error, {
      errorMessage: error instanceof Error ? error.message : String(error),
      errorStack: error instanceof Error ? error.stack : undefined
    });
  }
};
  