import { CheckCircle, Clock, AlertTriangle, Settings } from "lucide-react";

export interface ApiKey {
    id: string;
    name: string;
    key: string;
    encrypted_key?: string;
    key_preview: string;
    key_hash: string;
    permissions: string[];
    status: 'active' | 'inactive' | 'deleted';
    type: 'anon' | 'private';
    created_at: string;
    last_used?: string;
  }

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
