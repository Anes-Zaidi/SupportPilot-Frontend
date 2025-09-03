"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, Store, Plus, Trash2 } from 'lucide-react';

interface ShopifyStore {
  id: string;
  business_id: string;
  store_name: string;
  store_url: string;
  api_version: string;
  scopes: string[];
  is_active: boolean;
  is_connected: boolean;
  last_sync_at?: string;
  created_at: string;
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

interface ShopifyStoreManagerProps {
  businessId: string;
}

export default function ShopifyStoreManager({ businessId }: ShopifyStoreManagerProps) {
  const [store, setStore] = useState<ShopifyStore | null>(null);
  const [shopInfo, setShopInfo] = useState<ShopInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [showConnectForm, setShowConnectForm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    store_url: '',
    access_token: '',
    api_key: '',
    api_secret: '',
    scopes: ['read_products', 'write_orders', 'read_orders', 'read_customers', 'write_customers'],
    api_version: '2025-07'
  });

  useEffect(() => {
    loadStoreStatus();
  }, [businessId]);

  const loadStoreStatus = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/shopify/status/${businessId}`);
      const data = await response.json();

      if (data.connected) {
        setStore(data.store);
        // Load shop info if connected
        loadShopInfo();
      } else {
        setStore(null);
        setShopInfo(null);
      }
    } catch (err) {
      setError('Failed to load store status');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadShopInfo = async () => {
    try {
      const response = await fetch(`/api/shopify/products/${businessId}?limit=1`);
      if (response.ok) {
        // Store is connected and working
        // You could make a separate endpoint for shop info
      }
    } catch (err) {
      console.error('Failed to load shop info:', err);
    }
  };

  const testConnection = async () => {
    try {
      setIsTesting(true);
      setError(null);

      const response = await fetch('/api/shopify/test-connection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          store_url: formData.store_url,
          access_token: formData.access_token,
          api_version: formData.api_version,
        }),
      });

      const result = await response.json();

      if (result.valid) {
        setShopInfo(result.shop_info);
        setSuccess('✅ Connection test successful!');
      } else {
        setError(`❌ Connection failed: ${result.error}`);
        setShopInfo(null);
      }
    } catch (err) {
      setError('Failed to test connection');
      console.error(err);
    } finally {
      setIsTesting(false);
    }
  };

  const connectStore = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      const response = await fetch(`/api/shopify/connect?business_id=${businessId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('🎉 Shopify store connected successfully!');
        setStore(result.store);
        setShopInfo(result.shop_info);
        setShowConnectForm(false);
        // Reset form
        setFormData({
          store_url: '',
          access_token: '',
          api_key: '',
          api_secret: '',
          scopes: ['read_products', 'write_orders', 'read_orders', 'read_customers', 'write_customers'],
          api_version: '2025-07'
        });
      } else {
        setError(`❌ Failed to connect: ${result.error}`);
      }
    } catch (err) {
      setError('Failed to connect store');
      console.error(err);
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectStore = async () => {
    if (!confirm('Are you sure you want to disconnect your Shopify store?')) {
      return;
    }

    try {
      const response = await fetch(`/api/shopify/disconnect/${businessId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setStore(null);
        setShopInfo(null);
        setSuccess('Store disconnected successfully');
      } else {
        setError('Failed to disconnect store');
      }
    } catch (err) {
      setError('Failed to disconnect store');
      console.error(err);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          Loading store status...
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Alerts */}
      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {/* Connected Store Display */}
      {store && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5" />
              Connected Shopify Store
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Store Name</Label>
                <p className="font-medium">{store.store_name}</p>
              </div>
              <div>
                <Label>Store URL</Label>
                <p className="font-medium">{store.store_url}</p>
              </div>
              <div>
                <Label>API Version</Label>
                <p className="font-medium">{store.api_version}</p>
              </div>
              <div>
                <Label>Status</Label>
                <Badge variant={store.is_connected ? "default" : "secondary"}>
                  {store.is_connected ? "Connected" : "Disconnected"}
                </Badge>
              </div>
            </div>

            {shopInfo && (
              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Shop Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label>Shop Name</Label>
                    <p>{shopInfo.name}</p>
                  </div>
                  <div>
                    <Label>Currency</Label>
                    <p>{shopInfo.currencyCode}</p>
                  </div>
                  <div>
                    <Label>Email</Label>
                    <p>{shopInfo.email}</p>
                  </div>
                  {shopInfo.plan && (
                    <div>
                      <Label>Plan</Label>
                      <p>{shopInfo.plan.displayName}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button variant="outline" onClick={loadStoreStatus}>
                Refresh Status
              </Button>
              <Button variant="destructive" onClick={disconnectStore}>
                <Trash2 className="h-4 w-4 mr-2" />
                Disconnect Store
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Connect New Store */}
      {!store && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Connect Shopify Store
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!showConnectForm ? (
              <div className="text-center py-6">
                <Store className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium mb-2">No Shopify Store Connected</h3>
                <p className="text-gray-600 mb-4">
                  Connect your Shopify store to enable AI-powered customer service
                </p>
                <Button onClick={() => setShowConnectForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Connect Store
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="store_url">Store URL</Label>
                  <Input
                    id="store_url"
                    placeholder="my-store.myshopify.com"
                    value={formData.store_url}
                    onChange={(e) => setFormData({ ...formData, store_url: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="access_token">Access Token</Label>
                  <Input
                    id="access_token"
                    type="password"
                    placeholder="shpat_..."
                    value={formData.access_token}
                    onChange={(e) => setFormData({ ...formData, access_token: e.target.value })}
                  />
                </div>

                {shopInfo && (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      Ready to connect to <strong>{shopInfo.name}</strong>
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={testConnection}
                    disabled={isTesting || !formData.store_url || !formData.access_token}
                  >
                    {isTesting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                    Test Connection
                  </Button>
                  
                  <Button 
                    onClick={connectStore}
                    disabled={isConnecting || !shopInfo}
                  >
                    {isConnecting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                    Connect Store
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    onClick={() => setShowConnectForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
