"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  ShoppingCart, 
  Clock, 
  Star, 
  CheckCircle, 
  Zap,
  Globe,
  Shield,
  Smartphone,
  Bell
} from 'lucide-react';

interface WooCommerceIntegrationProps {
  businessId: string;
}

export default function WooCommerceIntegration({ businessId }: WooCommerceIntegrationProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Coming Soon Header */}
      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <ShoppingCart className="w-8 h-8 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">WooCommerce Integration</CardTitle>
          <Badge variant="secondary" className="mx-auto">
            <Clock className="w-3 h-3 mr-1" />
            Coming Soon
          </Badge>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            We're working on bringing the same powerful AI integration to your WordPress WooCommerce store. 
            Get ready for seamless product management and automated customer service.
          </p>
          
          <Alert className="max-w-md mx-auto">
            <Bell className="h-4 w-4" />
            <AlertDescription>
              <strong>Want early access?</strong> Join our waitlist to be the first to know when WooCommerce integration is available.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Features Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            What to Expect
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-lg">Core Features</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Product Sync</span>
                    <p className="text-sm text-gray-600">Real-time access to your WooCommerce product catalog</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Order Management</span>
                    <p className="text-sm text-gray-600">Create and track orders directly from AI conversations</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Inventory Tracking</span>
                    <p className="text-sm text-gray-600">Live inventory levels and stock notifications</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Customer Data</span>
                    <p className="text-sm text-gray-600">Access to customer profiles and order history</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-lg">Advanced Capabilities</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">WordPress Integration</span>
                    <p className="text-sm text-gray-600">Seamless integration with your WordPress site</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Multi-Site Support</span>
                    <p className="text-sm text-gray-600">Manage multiple WooCommerce stores</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Secure API Access</span>
                    <p className="text-sm text-gray-600">Enterprise-grade security for your store data</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Mobile Optimized</span>
                    <p className="text-sm text-gray-600">Perfect experience across all devices</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How it Will Work */}
      <Card>
        <CardHeader>
          <CardTitle>How WooCommerce Integration Will Work</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="font-bold text-blue-600">1</span>
                </div>
                <h4 className="font-medium mb-2">Install Plugin</h4>
                <p className="text-sm text-gray-600">
                  Download and install the AceKya AI plugin from the WordPress plugin directory
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="font-bold text-blue-600">2</span>
                </div>
                <h4 className="font-medium mb-2">Connect API</h4>
                <p className="text-sm text-gray-600">
                  Generate WooCommerce API keys and connect your store securely
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="font-bold text-blue-600">3</span>
                </div>
                <h4 className="font-medium mb-2">Start Selling</h4>
                <p className="text-sm text-gray-600">
                  Your AI assistant is ready to help customers with products and orders
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Signup */}
      <Card>
        <CardHeader>
          <CardTitle>Get Notified When Available</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-w-md mx-auto space-y-4">
            <p className="text-center text-gray-600">
              Join our waitlist to be the first to know when WooCommerce integration launches.
            </p>
            
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button>
                <Bell className="w-4 h-4 mr-2" />
                Notify Me
              </Button>
            </div>
            
            <p className="text-xs text-gray-500 text-center">
              We'll only email you about WooCommerce integration updates. No spam.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Current Alternative */}
      <Alert>
        <ShoppingCart className="h-4 w-4" />
        <AlertDescription>
          <strong>Need e-commerce integration now?</strong> Our Shopify integration is fully available and ready to use. 
          You can get started immediately with real-time product sync and order management.
        </AlertDescription>
      </Alert>
    </div>
  );
}
