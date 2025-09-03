import { useState, useEffect, useCallback } from 'react';

interface ShopInfo {
  name: string;
  url: string;
  currencyCode: string;
  email: string;
  plan?: {
    displayName: string;
  };
}

interface ShopifyStore {
  id: number;
  business_id: number;
  store_name: string;
  store_url: string;
  api_version: string;
  scopes: string[] | null;
  is_active: boolean;
  is_connected: boolean;
  created_at: string;
  updated_at: string | null;
}

interface ShopifyStatusData {
  connected: boolean;
  store: ShopifyStore | null;
  shop_info?: ShopInfo;
  error?: string;
}

export function useShopifyStatus(businessId: string) {
  const [data, setData] = useState<ShopifyStatusData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    if (!businessId) return;

    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(`/api/shopify/status/${businessId}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `HTTP ${response.status}`);
      }

      setData(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch status';
      setError(errorMessage);
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, [businessId]);

  const disconnect = useCallback(async () => {
    if (!businessId) return { success: false, error: 'Business ID required' };

    try {
      const response = await fetch(`/api/shopify/disconnect/${businessId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        // Refresh status after successful disconnect
        await fetchStatus();
      }

      return result;
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Disconnect failed',
      };
    }
  }, [businessId, fetchStatus]);

  const fetchProducts = useCallback(async (limit: number = 10) => {
    if (!businessId) return { products: [], error: 'Business ID required' };

    try {
      const response = await fetch(`/api/shopify/products/${businessId}?limit=${limit}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `HTTP ${response.status}`);
      }

      return result;
    } catch (err) {
      return {
        products: [],
        error: err instanceof Error ? err.message : 'Failed to fetch products',
      };
    }
  }, [businessId]);

  // Initial load
  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchStatus,
    disconnect,
    fetchProducts,
    isConnected: data?.connected === true,
    store: data?.store || null,
    shopInfo: data?.shop_info || null,
  };
}


