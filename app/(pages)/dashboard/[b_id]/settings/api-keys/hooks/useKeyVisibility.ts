import { useState } from 'react';
import { toggleKeyVisibility, copyToClipboard } from '../helpers';

export const useKeyVisibility = () => {
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const toggleVisibility = (keyId: string) => {
    toggleKeyVisibility(keyId, setVisibleKeys);
  };

  const copyKey = async (key: string, keyId: string) => {
    await copyToClipboard(key, keyId, setCopiedKey);
  };

  const isVisible = (keyId: string) => visibleKeys.has(keyId);
  const isCopied = (keyId: string) => copiedKey === keyId;

  return {
    visibleKeys,
    copiedKey,
    toggleVisibility,
    copyKey,
    isVisible,
    isCopied,
  };
};

