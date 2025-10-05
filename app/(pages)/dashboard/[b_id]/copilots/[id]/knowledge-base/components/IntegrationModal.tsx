"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  CheckCircle, 
  ExternalLink, 
  AlertCircle,
  Copy,
  Eye,
  EyeOff
} from "lucide-react";
import { Integration } from "./types";

interface IntegrationModalProps {
  integration: Integration | null;
  isOpen: boolean;
  onClose: () => void;
  onConnect: (integration: Integration, config: any) => void;
  businessId: string;
}

export default function IntegrationModal({
  integration,
  isOpen,
  onClose,
  onConnect,
  businessId
}: IntegrationModalProps) {
  const [config, setConfig] = useState<Record<string, string>>({});
  const [showApiKey, setShowApiKey] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  if (!integration) return null;

  const handleInputChange = (key: string, value: string) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await onConnect(integration, config);
      onClose();
    } catch (error) {
      console.error('Connection failed:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getIntegrationConfig = () => {
    switch (integration.id) {
      case 'shopify':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="shopify-domain" className="text-slate-300">
                Shopify Store Domain
              </Label>
              <Input
                id="shopify-domain"
                placeholder="your-store.myshopify.com"
                value={config.shopifyDomain || ''}
                onChange={(e) => handleInputChange('shopifyDomain', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div>
              <Label htmlFor="shopify-token" className="text-slate-300">
                Admin API Access Token
              </Label>
              <div className="relative">
                <Input
                  id="shopify-token"
                  type={showApiKey ? "text" : "password"}
                  placeholder="shpat_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  value={config.shopifyToken || ''}
                  onChange={(e) => handleInputChange('shopifyToken', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white pr-20"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="h-6 w-6 p-0 text-slate-400 hover:text-slate-300"
                  >
                    {showApiKey ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(config.shopifyToken || '')}
                    className="h-6 w-6 p-0 text-slate-400 hover:text-slate-300"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'facebook':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="facebook-page-id" className="text-slate-300">
                Facebook Page ID
              </Label>
              <Input
                id="facebook-page-id"
                placeholder="123456789012345"
                value={config.facebookPageId || ''}
                onChange={(e) => handleInputChange('facebookPageId', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div>
              <Label htmlFor="facebook-token" className="text-slate-300">
                Page Access Token
              </Label>
              <div className="relative">
                <Input
                  id="facebook-token"
                  type={showApiKey ? "text" : "password"}
                  placeholder="EAABwzLixnjYBO..."
                  value={config.facebookToken || ''}
                  onChange={(e) => handleInputChange('facebookToken', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white pr-20"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="h-6 w-6 p-0 text-slate-400 hover:text-slate-300"
                  >
                    {showApiKey ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(config.facebookToken || '')}
                    className="h-6 w-6 p-0 text-slate-400 hover:text-slate-300"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="text-center py-8">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-400">Configuration not available for this integration.</p>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: `${integration.color}20` }}
            >
              <div style={{ color: integration.color }}>
                {integration.icon}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Connect {integration.name}</h2>
              <p className="text-sm text-slate-400 font-normal">
                {integration.description}
              </p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Features */}
          <div>
            <h3 className="text-sm font-medium text-slate-200 mb-3">Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {integration.features.map((feature, index) => (
                <div key={index} className="flex items-center text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Configuration */}
          <div>
            <h3 className="text-sm font-medium text-slate-200 mb-3">Configuration</h3>
            {getIntegrationConfig()}
          </div>

          {/* Setup Instructions */}
          <div className="bg-slate-700 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-slate-200 mb-2">Setup Instructions</h3>
            <div className="text-sm text-slate-300 space-y-2">
              {integration.id === 'shopify' && (
                <>
                  <p>1. Go to your Shopify Admin → Apps → App and sales channel settings</p>
                  <p>2. Click "Develop apps" → "Create an app"</p>
                  <p>3. Configure Admin API access scopes</p>
                  <p>4. Install the app and copy the Admin API access token</p>
                </>
              )}
              {integration.id === 'facebook' && (
                <>
                  <p>1. Go to Facebook Developers → Create App</p>
                  <p>2. Add Messenger product to your app</p>
                  <p>3. Generate Page Access Token</p>
                  <p>4. Subscribe to webhook events</p>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isConnecting ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Connect Integration
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
