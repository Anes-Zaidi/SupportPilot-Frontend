import { encryptionService } from "@/services/encryption";
import { CheckCircle, Clock, AlertTriangle, Settings } from "lucide-react";

export interface ApiKey {
    id: string;
    name: string;
    key: string;
    encrypted_key?: string;
    createdAt: string;
    lastUsed?: string;
    permissions: string[];
    status: 'active' | 'inactive' | 'expired';
    type: 'anon' | 'private';
  }

export const fetchApiKeys = async (business_id: string, user_id : string, setApiKeys: (keys: ApiKey[]) => void, setIsLoading: (loading: boolean) => void) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/business/${business_id}/api-keys?user_id=${user_id}&business_id=${business_id}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch API keys');
      }
      
      const data = await response.json();
      
      // Transform data to match the interface - keys are already decrypted by API
      const transformedKeys: ApiKey[] = data.map((key: any) => ({
        id: key.id,
        name: key.name,
        key: key.key || key.key_preview || 'No key available', // Use decrypted key from API
        encrypted_key: key.encrypted_key,
        createdAt: key.created_at,
        lastUsed: key.last_used,
        permissions: key.permissions,
        status: key.status,
        type: key.type 
      }));
      
      setApiKeys(transformedKeys);
    } catch (error) {
      console.error('Error fetching API keys:', error);
      // You might want to show an error message to the user here
    } finally {
      setIsLoading(false);
    }
  };


  export const toggleKeyVisibility = (keyId: string, setVisibleKeys: React.Dispatch<React.SetStateAction<Set<string>>>) => {
    setVisibleKeys((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(keyId)) {
        newSet.delete(keyId);
      } else {
        newSet.add(keyId);
      }
      return newSet;
    });
  };

  export const copyToClipboard = async (text: string, keyId: string, setCopiedKey: (copiedKey: string | null) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(keyId);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  export const maskKey = (key: string) => {
    if (key.length <= 8) return key;
    return key.substring(0, 8) + "•".repeat(key.length - 12) + key.substring(key.length - 4);
  };

  export const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  export const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-yellow-600 bg-yellow-100';
      case 'expired': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  export const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'inactive': return <Clock className="w-4 h-4" />;
      case 'expired': return <AlertTriangle className="w-4 h-4" />;
      default: return <Settings className="w-4 h-4" />;
    }
  };

  export const getTypeColor = (type: string) => {
    switch (type) {
      case 'anon': return 'text-blue-600 bg-blue-100';
      case 'private': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  export const getTypeLabel = (type: string) => {
    switch (type) {
      case 'anon': return 'Anonymous';
      case 'private': return 'Private';
      default: return 'Unknown';
    }
  };


  export const handleCreateKey = async (business_id: string, user_id: string, setApiKeys: (keys: ApiKey[]) => void, setIsLoading: (loading: boolean) => void, setIsCreating: (creating: boolean) => void, isCreating: boolean, type: 'anon' | 'private' = 'private') => {
    
    if (isCreating) return;
    
    try {
      setIsCreating(true);
      // Generate a default name based on timestamp and type
      const typeLabel = type === 'anon' ? 'Anonymous' : 'Private';
      const defaultName = `${typeLabel} API Key ${new Date().toLocaleDateString()}`;
      
      const response = await fetch(`/api/business/${business_id}/api-keys`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: defaultName,
          permissions: ["read" , "write"],
          user_id: user_id,
          type: type
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create API key');
      }
      
      const newKey = await response.json();
      
      // Show the full API key in a modal or alert (only shown once)
      if (newKey.key) {
        alert(`API Key created successfully!\n\nKey: ${newKey.key}\n\nIMPORTANT: This is the only time you'll see the full key. Please save it securely.`);
      }
      
      // Refresh the list
      await fetchApiKeys(business_id, user_id, setApiKeys, setIsLoading);
    } catch (error) {
      console.error('Error creating API key:', error);
      alert('Failed to create API key. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  export const handleDeleteKey = async (business_id: string, user_id: string, setApiKeys: (keys: ApiKey[]) => void, setIsLoading: (loading: boolean) => void, setIsCreating: (creating: boolean) => void, keyId: string,) => {
    if (!confirm('Are you sure you want to delete this API key? This action cannot be undone.')) {
      return;
    }
    try {
      const response = await fetch(`/api/business/${business_id}/api-keys/${keyId}?user_id=${user_id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete API key');
      }
      
      // Refresh the list
      await fetchApiKeys(business_id, user_id, setApiKeys, setIsLoading);
    } catch (error) {
      console.error('Error deleting API key:', error);
      alert('Failed to delete API key. Please try again.');
    }
  };