/**
 * Encryption utilities for API key generation and management
 */

import crypto from 'crypto';
import config from '@/app/core/config';

export class EncryptionService {
  private encryptionKey: string;

  constructor() {
    this.encryptionKey = config.ENCRYPTION_KEY;
  }

  /**
   * Generate a key from the encryption key using PBKDF2
   */
  private generateKey(): Buffer {
    const salt = Buffer.from(config.SALT, 'utf8');
    return crypto.pbkdf2Sync(this.encryptionKey, salt, 100000, 32, 'sha256');
  }


  /**
   * Decrypt API key to get business ID and type
   */
  decryptApiKey(apiKey: string): { businessId: string; type: 'anon' | 'private' } {
    try {
      // Remove prefix and validate format
      if (!apiKey.startsWith('ecom_')) {
        throw new Error('Invalid API key format');
      }
      
      let encodedData = apiKey.substring(5); // Remove "ecom_" prefix
      
      // Restore base64 characters
      encodedData = encodedData.replace(/[-_]/g, (char) => {
        switch (char) {
          case '-': return '+';
          case '_': return '/';
          default: return char;
        }
      });
      
      // Add padding if needed
      while (encodedData.length % 4) {
        encodedData += '=';
      }
      
      // Decode the combined data (IV + encrypted)
      const combined = Buffer.from(encodedData, 'base64');
      
      // Extract IV (first 16 bytes) and encrypted data (rest)
      const iv = combined.slice(0, 16);
      const encryptedData = combined.slice(16);
      
      // Decrypt
      const key = this.generateKey();
      const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
      let decrypted = decipher.update(encryptedData, undefined, 'utf8');
      decrypted += decipher.final('utf8');
      
      // Parse decrypted data
      // Format: businessId:type:timestamp:randomSuffix (new format)
      // Format: businessId:timestamp:randomSuffix (old format for backward compatibility)
      const parts = decrypted.split(':');
      
      let businessId: string;
      let keyType: 'anon' | 'private';
      
      if (parts.length >= 4) {
        // New format with type
        businessId = parts[0];
        const type = parts[1];
        // Validate type
        if (type === 'anon' || type === 'private') {
          keyType = type;
        } else {
          // If invalid type, treat as old format
          businessId = parts[0];
          keyType = 'private'; // Default for backward compatibility
        }
      } else if (parts.length >= 3) {
        // Old format without type (backward compatibility)
        businessId = parts[0];
        keyType = 'private'; // Default for old keys
      } else {
        throw new Error('Invalid decrypted data format');
      }
      
      if (!businessId) {
        throw new Error('Invalid decrypted data');
      }
      
      return {
        businessId,
        type: keyType
      };
    } catch (error) {
      throw new Error(`Invalid API key: ${error}`);
    }
  }

  /**
   * Create a hash of the API key for storage
   */
  hashApiKey(apiKey: string): string {
    return crypto.createHash('sha256').update(apiKey).digest('hex');
  }

  /**
   * Double encrypt an API key for secure storage
   * This adds an additional layer of encryption using only the encryption key
   */
  doubleEncryptApiKey(apiKey: string): string {
    try {
      // Validate input
      if (!apiKey || typeof apiKey !== 'string') {
        throw new Error('Invalid API key: must be a non-empty string');
      }

      const key = this.generateKey();
      const iv = crypto.randomBytes(16);
      
      // Encrypt the API key
      const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
      let encrypted = cipher.update(apiKey, 'utf8');
      encrypted = Buffer.concat([encrypted, cipher.final()]);
      
      // Combine IV + encrypted data
      const combined = Buffer.concat([iv, encrypted]);
      
      // Return base64 encoded
      return combined.toString('base64');
    } catch (error) {
      throw new Error(`Failed to double encrypt API key: ${error}`);
    }
  }

  /**
   * Decrypt a double-encrypted API key
   */
  doubleDecryptApiKey(encryptedApiKey: string): string {
    try {
      // Validate input
      if (!encryptedApiKey || typeof encryptedApiKey !== 'string') {
        throw new Error('Invalid encrypted API key: must be a non-empty string');
      }

      // Decode the combined data (IV + encrypted)
      const combined = Buffer.from(encryptedApiKey, 'base64');
      
      // Validate buffer size (should be at least 16 bytes for IV)
      if (combined.length < 16) {
        throw new Error(`Invalid encrypted data: too short (${combined.length} bytes, need at least 16)`);
      }
      
      // Extract IV (first 16 bytes) and encrypted data (rest)
      const iv = combined.slice(0, 16);
      const encryptedData = combined.slice(16);
      
      // Decrypt
      const key = this.generateKey();
      const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
      let decrypted = decipher.update(encryptedData, undefined, 'utf8');
      decrypted += decipher.final('utf8');
      
      return decrypted;
    } catch (error) {
      throw new Error(`Failed to double decrypt API key: ${error}`);
    }
  }

  /**
   * Generate a random string
   */
  generateRandomString(length: number = 32): string {
    return crypto.randomBytes(Math.ceil(length / 2)).toString('hex').slice(0, length);
  }
}

// Export singleton instance
export const encryptionService = new EncryptionService();
