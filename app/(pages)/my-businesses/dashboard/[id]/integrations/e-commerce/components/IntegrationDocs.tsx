"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Store, 
  ShoppingCart,
  Copy,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Info,
  Code,
  Settings,
  Key,
  Lock
} from 'lucide-react';

export default function IntegrationDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-6 w-6" />
            Integration Documentation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            Complete guides for connecting your e-commerce platforms to AceKya AI. 
            Follow these step-by-step instructions to enable AI-powered customer service.
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="shopify" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="shopify">
            <Store className="w-4 h-4 mr-2" />
            Shopify Setup
          </TabsTrigger>
          <TabsTrigger value="woocommerce">
            <ShoppingCart className="w-4 h-4 mr-2" />
            WooCommerce (Soon)
          </TabsTrigger>
          <TabsTrigger value="troubleshooting">
            <Settings className="w-4 h-4 mr-2" />
            Troubleshooting
          </TabsTrigger>
        </TabsList>

        {/* Shopify Documentation */}
        <TabsContent value="shopify" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5" />
                Shopify Integration Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Prerequisites */}
              <div>
                <h3 className="text-lg font-medium mb-3">Prerequisites</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Active Shopify store (any plan)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Store owner or staff account with app development permissions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>AceKya AI business account</span>
                  </li>
                </ul>
              </div>

              {/* Step-by-step Guide */}
              <div className="space-y-6">
                <h3 className="text-lg font-medium">Step-by-Step Setup</h3>

                {/* Step 1 */}
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-blue-900 mb-2">
                    Step 1: Create a Custom App in Shopify
                  </h4>
                  <div className="space-y-3">
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Log in to your Shopify admin panel</li>
                      <li>Navigate to <strong>Settings → Apps and sales channels</strong></li>
                      <li>Click <strong>"Develop apps"</strong></li>
                      <li>Click <strong>"Create an app"</strong></li>
                      <li>Enter app name: <code className="bg-gray-100 px-2 py-1 rounded">AceKya AI Integration</code></li>
                      <li>Click <strong>"Create app"</strong></li>
                    </ol>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-blue-900 mb-2">
                    Step 2: Configure API Scopes
                  </h4>
                  <div className="space-y-3">
                    <p className="text-sm">Click on <strong>"Configuration"</strong> and add these scopes:</p>
                    
                    <Alert>
                      <Key className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Required Scopes:</strong> Copy this list exactly as shown below
                      </AlertDescription>
                    </Alert>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium">Admin API Access Scopes</h5>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard('read_products\nwrite_orders\nread_orders\nread_customers\nwrite_customers', 'scopes')}
                        >
                          {copiedCode === 'scopes' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          {copiedCode === 'scopes' ? 'Copied!' : 'Copy'}
                        </Button>
                      </div>
                      <ul className="text-sm space-y-1 font-mono">
                        <li>• read_products</li>
                        <li>• write_orders</li>
                        <li>• read_orders</li>
                        <li>• read_customers</li>
                        <li>• write_customers</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-blue-900 mb-2">
                    Step 3: Install the App
                  </h4>
                  <div className="space-y-3">
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Click <strong>"Install app"</strong> in your custom app</li>
                      <li>Review the permissions and click <strong>"Install"</strong></li>
                      <li>You'll be redirected to the app details page</li>
                    </ol>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-blue-900 mb-2">
                    Step 4: Get Your Access Token
                  </h4>
                  <div className="space-y-3">
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>In the app details, click <strong>"API credentials"</strong></li>
                      <li>Under <strong>"Admin API access token"</strong>, click <strong>"Reveal token once"</strong></li>
                      <li>Copy the access token (starts with <code>shpat_</code>)</li>
                    </ol>
                    
                    <Alert>
                      <Lock className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Important:</strong> Save this token securely. Shopify will only show it once!
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-medium text-green-900 mb-2">
                    Step 5: Connect in AceKya AI
                  </h4>
                  <div className="space-y-3">
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Go to your business integrations page in AceKya AI</li>
                      <li>Click <strong>"Connect Shopify Store"</strong></li>
                      <li>Enter your store URL (e.g., <code>my-store.myshopify.com</code>)</li>
                      <li>Paste your access token</li>
                      <li>Click <strong>"Test Connection"</strong> to verify</li>
                      <li>Click <strong>"Connect Store"</strong> to complete setup</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* What Happens Next */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">🎉 What Happens Next?</h4>
                <ul className="text-sm space-y-1 text-green-800">
                  <li>• Your AI assistant can access real-time product data</li>
                  <li>• Customers can place orders through AI conversations</li>
                  <li>• Inventory levels are always up-to-date</li>
                  <li>• Order tracking and status updates work automatically</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Quick Reference */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Reference</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Required Shopify Permissions</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <strong>Manage and install apps</strong></li>
                    <li>• <strong>Develop apps</strong></li>
                    <li>• <strong>View/manage products</strong></li>
                    <li>• <strong>View/manage orders</strong></li>
                    <li>• <strong>View/manage customers</strong></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Useful Links</h4>
                  <ul className="text-sm space-y-1">
                    <li>
                      <a 
                        href="https://help.shopify.com/en/manual/apps/custom-apps" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-1"
                      >
                        Shopify Custom Apps Guide
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                    <li>
                      <a 
                        href="https://shopify.dev/docs/api" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-1"
                      >
                        Shopify API Documentation
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* WooCommerce Documentation */}
        <TabsContent value="woocommerce" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                WooCommerce Integration (Coming Soon)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-12">
              <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-medium mb-2">Documentation Coming Soon</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                We're preparing comprehensive documentation for WooCommerce integration. 
                It will include plugin installation, API setup, and configuration guides.
              </p>
              <Badge variant="secondary">
                <Code className="w-3 h-3 mr-1" />
                In Development
              </Badge>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Troubleshooting */}
        <TabsContent value="troubleshooting" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Troubleshooting Common Issues
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Common Issues */}
              <div className="space-y-4">
                <div className="border border-red-200 bg-red-50 p-4 rounded-lg">
                  <h4 className="font-medium text-red-900 mb-2">❌ "Connection failed" Error</h4>
                  <div className="text-sm text-red-800 space-y-2">
                    <p><strong>Possible causes:</strong></p>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Incorrect store URL format</li>
                      <li>Invalid access token</li>
                      <li>Missing required API scopes</li>
                      <li>App not installed on store</li>
                    </ul>
                    <p><strong>Solutions:</strong></p>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Verify store URL ends with .myshopify.com</li>
                      <li>Double-check access token is copied correctly</li>
                      <li>Ensure all required scopes are enabled</li>
                      <li>Reinstall the custom app if needed</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-yellow-200 bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-2">⚠️ "No products found" Warning</h4>
                  <div className="text-sm text-yellow-800 space-y-2">
                    <p><strong>Possible causes:</strong></p>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Store has no products</li>
                      <li>Products not published</li>
                      <li>Missing read_products scope</li>
                    </ul>
                    <p><strong>Solutions:</strong></p>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Add products to your Shopify store</li>
                      <li>Ensure products are published and active</li>
                      <li>Check API scopes include read_products</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-blue-200 bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">ℹ️ Permission Denied Issues</h4>
                  <div className="text-sm text-blue-800 space-y-2">
                    <p><strong>If you can't create custom apps:</strong></p>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>You need to be the store owner or have proper permissions</li>
                      <li>Contact your store owner to grant "Develop apps" permission</li>
                      <li>Some plans may restrict custom app development</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Support */}
              <div className="border-t pt-6">
                <h4 className="font-medium mb-3">Still Need Help?</h4>
                <p className="text-sm text-gray-600 mb-4">
                  If you're still experiencing issues after trying these solutions, our support team is here to help.
                </p>
                <div className="flex gap-3">
                  <Button variant="outline">
                    <BookOpen className="w-4 h-4 mr-2" />
                    View Full Docs
                  </Button>
                  <Button>
                    Contact Support
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
