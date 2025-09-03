import { useState, useCallback, useEffect } from 'react';
import { useDebounce } from './useDebounce';

interface ConnectionFormData {
  store_url: string;
  access_token: string;
  api_version: string;
}

interface ShopInfo {
  name: string;
  url: string;
  currencyCode: string;
  email: string;
  plan?: {
    displayName: string;
  };
}

interface ConnectionTestResult {
  valid: boolean;
  shop_info?: ShopInfo;
  error?: string;
}

export function useShopifyConnection() {
  const [formData, setFormData] = useState<ConnectionFormData>({
    store_url: '',
    access_token: '',
    api_version: '2025-07'
  });

  const [connectionResult, setConnectionResult] = useState<ConnectionTestResult | null>(null);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [lastTestedData, setLastTestedData] = useState<string>('');

  // Debounce the form data changes
  const debouncedFormData = useDebounce(formData, 1000);

  // Test connection function
  const testConnection = useCallback(async (data: ConnectionFormData): Promise<ConnectionTestResult> => {
    if (!data.store_url || !data.access_token) {
      return { valid: false, error: 'Store URL and access token are required' };
    }

    try {
      const response = await fetch('/api/shopify/test-connection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      return {
        valid: false,
        error: error instanceof Error ? error.message : 'Connection test failed',
      };
    }
  }, []);

  // Auto-test connection when debounced data changes
  useEffect(() => {
    const dataString = JSON.stringify(debouncedFormData);
    
    // Only test if data has changed and both required fields are present
    if (
      dataString !== lastTestedData &&
      debouncedFormData.store_url &&
      debouncedFormData.access_token
    ) {
      setIsTestingConnection(true);
      setLastTestedData(dataString);
      
      testConnection(debouncedFormData)
        .then(result => {
          setConnectionResult(result);
        })
        .catch(error => {
          setConnectionResult({
            valid: false,
            error: error instanceof Error ? error.message : 'Connection test failed',
          });
        })
        .finally(() => {
          setIsTestingConnection(false);
        });
    }
  }, [debouncedFormData, lastTestedData, testConnection]);

  // Manual test function for button clicks
  const manualTestConnection = useCallback(async () => {
    setIsTestingConnection(true);
    const result = await testConnection(formData);
    setConnectionResult(result);
    setIsTestingConnection(false);
    return result;
  }, [formData, testConnection]);

  // Connect to Shopify
  const connectStore = useCallback(async (businessId: string, scopes: string[] = []) => {
    try {
      const response = await fetch(`/api/shopify/connect?business_id=${businessId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          scopes,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Connection failed',
      };
    }
  }, [formData]);

  // Reset connection state
  const resetConnection = useCallback(() => {
    setConnectionResult(null);
    setIsTestingConnection(false);
    setLastTestedData('');
  }, []);

  // Update form data
  const updateFormData = useCallback((updates: Partial<ConnectionFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  }, []);

  return {
    formData,
    updateFormData,
    connectionResult,
    isTestingConnection,
    manualTestConnection,
    connectStore,
    resetConnection,
    isReadyToConnect: connectionResult?.valid === true,
  };
}


