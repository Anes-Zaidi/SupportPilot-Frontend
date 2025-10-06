import { useState, useEffect } from 'react';
import { User } from '@/app/lib/types/types';
import { ApiKey, fetchApiKeys, handleCreateKey, handleDeleteKey } from '../helpers';

export const useApiKeys = (businessId: string, user: User | null) => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  // Fetch API keys when user is available
  useEffect(() => {
    if (!user) return;
    fetchApiKeys(businessId, user.id, setApiKeys, setIsLoading);
  }, [businessId, user]);

  const createKey = async (type: 'anon' | 'private') => {
    if (!user) return;
    await handleCreateKey(businessId, user.id, setApiKeys, setIsLoading, setIsCreating, isCreating, type);
  };

  const deleteKey = async (keyId: string) => {
    if (!user) return;
    await handleDeleteKey(businessId, user.id, setApiKeys, setIsLoading, setIsCreating, keyId);
  };

  const getKeyByType = (type: 'anon' | 'private') => {
    return apiKeys.find(key => key.type === type) || null;
  };

  const hasPrivateKey = () => {
    return apiKeys.some(key => key.type === 'private');
  };

  return {
    apiKeys,
    isLoading,
    isCreating,
    createKey,
    deleteKey,
    getKeyByType,
    hasPrivateKey,
  };
};

