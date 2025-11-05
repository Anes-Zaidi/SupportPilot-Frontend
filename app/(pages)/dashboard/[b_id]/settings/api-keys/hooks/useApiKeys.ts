import { useState, useEffect } from 'react';
import { User } from '@/app/lib/types/types';
import { ApiKey} from '../actions';
import {fetchApiKeys, handleCreateKey, handleDeleteKey  } from "../actions"
import { Info } from 'lucide-react';

export const useApiKeys = (businessId: string, user: User | null) => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  // Fetch API keys when user is available
  useEffect(() => {
    if (!user) return;
    
    const loadApiKeys = async () => {
      setIsLoading(true);
      try {
        const keys = await fetchApiKeys(businessId, user.id);
        setApiKeys(keys);
      } catch (error) {
        console.error('Error fetching API keys:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadApiKeys();
  }, [businessId, user]);

  const refreshKeys = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const keys = await fetchApiKeys(businessId, user.id);
      setApiKeys(keys);
    } catch (error) {
      console.error('Error fetching API keys:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const createKey = async (type: 'anon' | 'private') => {
    if (!user) return;
    setIsCreating(true)
    try {
      await handleCreateKey(businessId, user.id, type);
    }catch(error){
      alert("An expected error happended, please try again")
    } finally{
      setIsCreating(false)
      refreshKeys()
    }
  };

  const deleteKey = async (keyId: string) => {
    if (!user) return;
    if(!confirm("Are you sure you want to delete your API key?")) return
    try{
      await handleDeleteKey(businessId, user.id, refreshKeys, keyId);
    }catch(error){
      alert("Unexpected Error : Failed to delete API key, please try again")
    }finally{
      refreshKeys()
    }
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

