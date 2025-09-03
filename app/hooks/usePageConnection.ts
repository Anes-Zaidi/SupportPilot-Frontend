import { useState } from 'react';

interface FacebookPage {
  id: string;
  name: string;
  access_token: string;
  category: string;
  fan_count?: number;
  instagram_business_account?: {
    id: string;
    username: string;
    profile_picture_url?: string;
    followers_count?: number;
    media_count?: number;
  };
}

interface InstagramAccount {
  page_id: string;
  page_name: string;
  instagram_account: {
    id: string;
    username: string;
    profile_picture_url?: string;
    followers_count?: number;
    media_count?: number;
  };
}

interface ConnectPageParams {
  business_id: string;
  page_id: string;
  page_name: string;
  page_access_token: string;
  platform: string;
  instagram_account?: any;
}

export const usePageConnection = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connectPage = async (params: ConnectPageParams) => {
    setIsConnecting(true);
    setError(null);

    try {
      const response = await fetch('/api/channels/facebook/connect-page', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to connect page');
      }

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setIsConnecting(false);
    }
  };

  const connectMultiplePages = async (selectedPages: { page: FacebookPage; platform: string }[], businessId: string) => {
    setIsConnecting(true);
    setError(null);

    try {
      const connectionPromises = selectedPages.map(({ page, platform }) => {
        const params: ConnectPageParams = {
          business_id: businessId,
          page_id: page.id,
          page_name: page.name,
          page_access_token: page.access_token,
          platform,
          instagram_account: platform === 'instagram' ? page.instagram_business_account : undefined,
        };

        return connectPage(params);
      });

      const results = await Promise.all(connectionPromises);
      return results;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setIsConnecting(false);
    }
  };

  return {
    connectPage,
    connectMultiplePages,
    isConnecting,
    error,
    clearError: () => setError(null),
  };
};
