import { useState, useEffect } from 'react';

interface EcommerceIntegrationStatus {
  hasEcommerceIntegration: boolean;
  currentPlatform: string | null;
  integration: any | null;
  availablePlatforms: string[];
  isLoading: boolean;
  error: string | null;
}

export function useEcommerceIntegration(businessId: string): EcommerceIntegrationStatus {
  const [status, setStatus] = useState<EcommerceIntegrationStatus>({
    hasEcommerceIntegration: false,
    currentPlatform: null,
    integration: null,
    availablePlatforms: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const checkIntegrationStatus = async () => {
      if (!businessId) {
        setStatus(prev => ({ ...prev, isLoading: false, error: 'Business ID is required' }));
        return;
      }

      try {
        setStatus(prev => ({ ...prev, isLoading: true, error: null }));

        const response = await fetch(`/api/integrations/ecommerce/check/${businessId}`);
        const result = await response.json();

        if (response.ok && result.success) {
          setStatus(prev => ({
            ...prev,
            hasEcommerceIntegration: result.data.hasEcommerceIntegration,
            currentPlatform: result.data.currentPlatform,
            integration: result.data.integration,
            availablePlatforms: result.data.availablePlatforms,
            isLoading: false,
            error: null,
          }));
        } else {
          setStatus(prev => ({
            ...prev,
            isLoading: false,
            error: result.error || 'Failed to check integration status',
          }));
        }
      } catch (error) {
        setStatus(prev => ({
          ...prev,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        }));
      }
    };

    checkIntegrationStatus();
  }, [businessId]);

  return status;
}
