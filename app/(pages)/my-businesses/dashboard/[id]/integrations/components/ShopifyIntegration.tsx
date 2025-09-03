"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEcommerceIntegration } from '@/app/hooks/useEcommerceIntegration';
import { useTranslation } from 'react-i18next';

import { 
  Loader2, 
  CheckCircle, 
  XCircle, 
  Store, 
  Plus, 
  Trash2, 
  ExternalLink,
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  ShoppingBag,
  DollarSign,
  Package,
  AlertCircle
} from 'lucide-react';

interface ShopifyStore {
  id: number;
  business_id: number;
  store_url: string;
  api_version: string;
  scopes: string[];
  is_connected: boolean;
  created_at: string;
  updated_at: string;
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

interface ShopifyIntegrationProps {
  businessId: string;
}

export default function ShopifyIntegration({ businessId }: ShopifyIntegrationProps) {
  const { t } = useTranslation('integrations');
  const [store, setStore] = useState<ShopifyStore | null>(null);
  const [shopInfo, setShopInfo] = useState<ShopInfo | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [showConnectForm, setShowConnectForm] = useState(false);
  const [showAccessToken, setShowAccessToken] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [connectionValid, setConnectionValid] = useState<boolean | null>(null);
  const integrationStatus = useEcommerceIntegration(businessId);

  // Form state
  const [formData, setFormData] = useState({
    store_url: '',
    access_token: '',
    api_version: '2025-07'
  });

  useEffect(() => {
    loadStoreStatus();
  }, [businessId]);

  // Trigger debounced test when form data changes
  useEffect(() => {
    if (formData.store_url && formData.access_token) {
      setConnectionValid(null);
      setShopInfo(null);
      setError(null);
      setSuccess(null);
      
      // Debounced connection test - runs 1 second after user stops typing
      const timeoutId = setTimeout(async () => {
        await testConnection();
      }, 1000);

      return () => clearTimeout(timeoutId);
    } else {
      setConnectionValid(null);
      setShopInfo(null);
    }
  }, [formData.store_url, formData.access_token]);

  const loadStoreStatus = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetch(`/api/shopify/status/${businessId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();

      if (data.connected && data.integration) {
        setStore(data.integration);
        setShopInfo(data.shop_info);
        setConnectionValid(data.connection_valid);
        await loadProducts();
      } else {
        setStore(null);
        setShopInfo(null);
        setProducts([]);
        setConnectionValid(null);
      }
    } catch (err) {
              setError(`${t('ecommerce.platforms.shopify.failedToLoadStatus')}: ${err instanceof Error ? err.message : 'Unknown error'}`);
        console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadProducts = async () => {
    try {
      const response = await fetch(`/api/shopify/products/${businessId}?limit=5`);
      
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products || data.data?.products || []);
      } else {
        console.warn(t('ecommerce.platforms.shopify.failedToLoadProducts'));
        setProducts([]);
      }
    } catch (err) {
      console.error('Failed to load products:', err);
      setProducts([]);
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
        setConnectionValid(true);
        setSuccess(`✅ ${t('ecommerce.platforms.shopify.connectionReady', { shopName: result.shop_info?.name, currency: result.shop_info?.currencyCode })}`);
      } else {
        setError(`❌ ${t('ecommerce.platforms.shopify.connectionFailed')}: ${result.error}`);
        setShopInfo(null);
        setConnectionValid(false);
      }
    } catch (err) {
      setError(t('ecommerce.platforms.shopify.failedToTestConnection'));
      setConnectionValid(false);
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
        body: JSON.stringify({
          ...formData,
          scopes: ['read_products', 'write_orders', 'read_orders', 'read_customers', 'write_customers']
        }),
      });

      const result = await response.json();

      if (result.success || result.data) {
        setSuccess(t('ecommerce.platforms.shopify.successConnected'));
        setStore(result.data?.integration || result.integration);
        setShopInfo(result.data?.shop_info || result.shop_info);
        setShowConnectForm(false);
        setConnectionValid(true);
        await loadProducts();
        // Reset form
        setFormData({
          store_url: '',
          access_token: '',
          api_version: '2025-07'
        });
      } else {
        setError(`${t('ecommerce.platforms.shopify.failedToConnect')}: ${result.error || result.message}`);
      }
    } catch (err) {
      setError(t('ecommerce.platforms.shopify.failedToConnect'));
      console.error(err);
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectStore = async () => {
    if (!confirm(t('ecommerce.platforms.shopify.confirmDisconnect'))) {
      return;
    }

    try {
      const response = await fetch(`/api/shopify/disconnect/${businessId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (response.ok && (result.success || result.data)) {
        setStore(null);
        setShopInfo(null);
        setProducts([]);
        setConnectionValid(null);
        setSuccess(t('ecommerce.platforms.shopify.successDisconnected'));
      } else {
        setError(`${t('ecommerce.platforms.shopify.failedToDisconnect')}: ${result.error || result.message}`);
      }
    } catch (err) {
      setError(t('ecommerce.platforms.shopify.failedToDisconnect'));
      console.error(err);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setSuccess(t('ecommerce.platforms.shopify.successCopied'));
    setTimeout(() => setSuccess(null), 2000);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          {t('ecommerce.platforms.shopify.loadingIntegration')}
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
      {store ? (
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">{t('ecommerce.platforms.shopify.tabs.overview')}</TabsTrigger>
            <TabsTrigger value="products">{t('ecommerce.platforms.shopify.tabs.products')}</TabsTrigger>
            <TabsTrigger value="settings">{t('ecommerce.platforms.shopify.tabs.settings')}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store className="h-5 w-5" />
                  {t('ecommerce.platforms.shopify.connectedStore')}
                  {connectionValid === false && (
                    <Badge variant="destructive">{t('ecommerce.platforms.shopify.connectionIssues')}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>{t('ecommerce.platforms.shopify.storeUrl')}</Label>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{store.store_url}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(`https://${store.store_url}`, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label>{t('ecommerce.platforms.shopify.status')}</Label>
                    <Badge variant={connectionValid !== false ? "default" : "destructive"}>
                      {connectionValid !== false ? t('ecommerce.platforms.shopify.connected') : t('ecommerce.platforms.shopify.connectionError')}
                    </Badge>
                  </div>
                  <div>
                    <Label>{t('ecommerce.platforms.shopify.apiVersion')}</Label>
                    <p className="font-medium">{store.api_version}</p>
                  </div>
                  <div>
                    <Label>{t('ecommerce.platforms.shopify.lastUpdated')}</Label>
                    <p className="font-medium">
                      {store.updated_at ? new Date(store.updated_at).toLocaleDateString() : t('ecommerce.platforms.shopify.never')}
                    </p>
                  </div>
                </div>

                {shopInfo && (
                  <div className="border-t pt-4 space-y-3">
                    <h4 className="font-medium">{t('ecommerce.platforms.shopify.shopInformation')}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <Label>{t('ecommerce.platforms.shopify.shopName')}</Label>
                        <p>{shopInfo.name}</p>
                      </div>
                      <div>
                        <Label>{t('ecommerce.platforms.shopify.currency')}</Label>
                        <p>{shopInfo.currencyCode}</p>
                      </div>
                      <div>
                        <Label>{t('ecommerce.platforms.shopify.email')}</Label>
                        <p>{shopInfo.email}</p>
                      </div>
                      {shopInfo.plan && (
                        <div>
                          <Label>{t('ecommerce.platforms.shopify.plan')}</Label>
                          <p>{shopInfo.plan.displayName}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Recent Products
                  </CardTitle>
                  <Button variant="outline" onClick={loadProducts}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {products.length > 0 ? (
                  <div className="space-y-3">
                    {products.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {product.image && (
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-12 h-12 object-cover rounded"
                            />
                          )}
                          <div>
                            <h4 className="font-medium">{product.title}</h4>
                            <p className="text-sm text-gray-600">
                              {product.variants?.length || 0} variants • {product.inventory} in stock
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium flex items-center">
                            <DollarSign className="w-4 h-4" />
                            {product.price_range.min}
                            {product.price_range.min !== product.price_range.max && 
                              ` - ${product.price_range.max}`
                            }
                          </p>
                          <p className="text-sm text-gray-600">{product.price_range.currency}</p>
                        </div>
                      </div>
                    ))}
                    <div className="text-center pt-4">
                      <Button variant="outline" onClick={() => window.open(`https://${store.store_url}/admin/products`, '_blank')}>
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        View All Products in Shopify
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-medium mb-2">No Products Found</h3>
                    <p className="text-gray-600 mb-4">
                      Your store doesn't have any products yet, or they're not accessible with current permissions.
                    </p>
                    <Button variant="outline" onClick={() => window.open(`https://${store.store_url}/admin/products`, '_blank')}>
                      Add Products in Shopify
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Danger Zone</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg">
                  <div>
                    <h4 className="font-medium">Disconnect Store</h4>
                    <p className="text-sm text-gray-600">
                      Remove the connection to your Shopify store. This will disable AI access to your products and orders.
                    </p>
                  </div>
                  <Button variant="destructive" onClick={disconnectStore}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Disconnect
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      ) : (
        /* Connect New Store */
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Connect Shopify Store
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Verification Check */}
            {integrationStatus.hasEcommerceIntegration && integrationStatus.currentPlatform !== 'shopify' && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {t('ecommerce.platforms.shopify.cannotConnect', { platform: integrationStatus.currentPlatform })}
                </AlertDescription>
              </Alert>
            )}
            {!showConnectForm ? (
              <div className="text-center py-8">
                <Store className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-medium mb-2">{t('ecommerce.platforms.shopify.connectSubtitle')}</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  {t('ecommerce.platforms.shopify.connectDescription')}
                </p>
                <Button 
                  onClick={() => setShowConnectForm(true)} 
                  size="lg"
                  disabled={integrationStatus.hasEcommerceIntegration && integrationStatus.currentPlatform !== 'shopify'}
                >
                  <Plus className="h-5 w-5 mr-2" />
                  {integrationStatus.hasEcommerceIntegration && integrationStatus.currentPlatform !== 'shopify' 
                    ? t('ecommerce.platforms.shopify.blockedByExisting')
                    : t('ecommerce.platforms.shopify.getStarted')
                  }
                </Button>
              </div>
            ) : (
              <div className="max-w-md mx-auto space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-lg font-medium mb-2">Connect Your Store</h3>
                  <p className="text-sm text-gray-600">
                    Enter your store details below. Connection will be tested automatically.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="store_url">Store URL</Label>
                    <Input
                      id="store_url"
                      placeholder="my-store.myshopify.com"
                      value={formData.store_url}
                      onChange={(e) => {
                        const value = e.target.value.replace(/^https?:\/\//, '').replace(/\/$/, '');
                        setFormData({ ...formData, store_url: value });
                      }}
                      className={connectionValid === false ? 'border-red-500' : ''}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Enter your store's .myshopify.com URL (without https://)
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="access_token">Admin API Access Token</Label>
                    <div className="relative">
                      <Input
                        id="access_token"
                        type={showAccessToken ? "text" : "password"}
                        placeholder="shpat_..."
                        value={formData.access_token}
                        onChange={(e) => setFormData({ ...formData, access_token: e.target.value })}
                        className={`pr-20 ${connectionValid === false ? 'border-red-500' : ''}`}
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center gap-1 pr-3">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowAccessToken(!showAccessToken)}
                        >
                          {showAccessToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        {formData.access_token && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(formData.access_token)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Get this from your Shopify admin → Apps → Develop apps
                    </p>
                  </div>

                  {/* Connection Status */}
                  {isTesting && (
                    <Alert>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <AlertDescription>
                        Testing connection...
                      </AlertDescription>
                    </Alert>
                  )}

                  {connectionValid === true && shopInfo && (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Ready to connect to <strong>{shopInfo.name}</strong> ({shopInfo.currencyCode})
                      </AlertDescription>
                    </Alert>
                  )}

                  {connectionValid === false && (
                    <Alert variant="destructive">
                      <XCircle className="h-4 w-4" />
                      <AlertDescription>
                        Connection failed. Please check your credentials.
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="flex gap-2">
                    
                    <Button 
                      onClick={connectStore}
                      disabled={isConnecting || connectionValid !== true || !formData.store_url || !formData.access_token}
                      className="flex-1"
                    >
                      {isConnecting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                      Connect Store
                    </Button>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    onClick={() => {
                      setShowConnectForm(false);
                      setFormData({
                        store_url: '',
                        access_token: '',
                        api_version: '2025-07'
                      });
                      setConnectionValid(null);
                      setShopInfo(null);
                      setError(null);
                      setSuccess(null);
                    }}
                    className="w-full"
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

