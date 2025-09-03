"use client";

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FaFacebook, FaInstagram, CheckCircle, AlertCircle } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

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

interface FacebookPage {
  id: string;
  name: string;
  access_token: string;
  category: string;
  fan_count?: number;
  instagram_business_account?: InstagramAccount['instagram_account'];
}

interface PageSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  pages: FacebookPage[];
  instagramAccounts: InstagramAccount[];
  businessId: string;
  onConnect: (selectedPages: { page: FacebookPage; platform: string }[]) => void;
}

export default function PageSelectionModal({
  isOpen,
  onClose,
  pages,
  instagramAccounts,
  businessId,
  onConnect
}: PageSelectionModalProps) {
  const { t } = useTranslation('integrations');
  const [selectedPages, setSelectedPages] = useState<{ page: FacebookPage; platform: string }[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);

  const handlePageToggle = (page: FacebookPage, platform: string) => {
    const existingIndex = selectedPages.findIndex(
      sp => sp.page.id === page.id && sp.platform === platform
    );

    if (existingIndex >= 0) {
      // Remove if already selected
      setSelectedPages(selectedPages.filter((_, index) => index !== existingIndex));
    } else {
      // Add if not selected
      setSelectedPages([...selectedPages, { page, platform }]);
    }
  };

  const handleConnect = async () => {
    if (selectedPages.length === 0) return;
    
    setIsConnecting(true);
    try {
      await onConnect(selectedPages);
      onClose();
    } catch (error) {
      console.error('Error connecting pages:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const isPageSelected = (page: FacebookPage, platform: string) => {
    return selectedPages.some(sp => sp.page.id === page.id && sp.platform === platform);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {t('selectPagesToConnect')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Alert */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {t('pageSelectionInfo')}
            </AlertDescription>
          </Alert>

          {/* Facebook Pages */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FaFacebook className="text-blue-600" />
              {t('facebookPages')} ({pages.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pages.map((page) => (
                <Card key={page.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={isPageSelected(page, 'facebook')}
                          onCheckedChange={() => handlePageToggle(page, 'facebook')}
                        />
                        <div>
                          <CardTitle className="text-base">{page.name}</CardTitle>
                          <p className="text-sm text-gray-600">{page.category}</p>
                          {page.fan_count && (
                            <p className="text-xs text-gray-500">
                              {page.fan_count.toLocaleString()} followers
                            </p>
                          )}
                        </div>
                      </div>
                      {page.instagram_business_account && (
                        <Badge variant="outline" className="text-pink-600 border-pink-300">
                          <FaInstagram className="w-3 h-3 mr-1" />
                          Instagram Connected
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Instagram Accounts */}
          {instagramAccounts.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FaInstagram className="text-pink-600" />
                {t('instagramAccounts')} ({instagramAccounts.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {instagramAccounts.map((account) => {
                  const page = pages.find(p => p.id === account.page_id);
                  if (!page) return null;
                  
                  return (
                    <Card key={account.instagram_account.id} className="relative">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Checkbox
                              checked={isPageSelected(page, 'instagram')}
                              onCheckedChange={() => handlePageToggle(page, 'instagram')}
                            />
                            <div>
                              <CardTitle className="text-base">
                                @{account.instagram_account.username}
                              </CardTitle>
                              <p className="text-sm text-gray-600">
                                Connected to {account.page_name}
                              </p>
                              {account.instagram_account.followers_count && (
                                <p className="text-xs text-gray-500">
                                  {account.instagram_account.followers_count.toLocaleString()} followers
                                </p>
                              )}
                            </div>
                          </div>
                          <Badge variant="outline" className="text-pink-600 border-pink-300">
                            <FaInstagram className="w-3 h-3 mr-1" />
                            Instagram
                          </Badge>
                        </div>
                      </CardHeader>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selection Summary */}
          {selectedPages.length > 0 && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">
                {t('selectedPages')} ({selectedPages.length})
              </h4>
              <div className="space-y-2">
                {selectedPages.map(({ page, platform }) => (
                  <div key={`${page.id}-${platform}`} className="flex items-center gap-2 text-sm text-blue-800">
                    <CheckCircle className="w-4 h-4" />
                    {page.name} - {platform === 'facebook' ? 'Facebook' : 'Instagram'}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              {t('cancel')}
            </Button>
            <Button
              onClick={handleConnect}
              disabled={selectedPages.length === 0 || isConnecting}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isConnecting ? t('connecting') : t('connectSelectedPages')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
