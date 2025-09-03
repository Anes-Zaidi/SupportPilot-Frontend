import { NextRequest, NextResponse } from 'next/server';

interface TestConnectionRequest {
  store_url: string;
  access_token: string;
  api_version?: string;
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

export async function POST(request: NextRequest) {
  try {
    const { store_url, access_token, api_version = '2025-07' }: TestConnectionRequest = await request.json();

    if (!store_url || !access_token) {
      return NextResponse.json(
        { valid: false, error: 'Store URL and access token are required' },
        { status: 400 }
      );
    }

    // Clean up store URL
    const cleanStoreUrl = store_url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    
    // Test connection to Shopify
    const shopifyUrl = `https://${cleanStoreUrl}/admin/api/${api_version}/shop.json`;
    
    const response = await fetch(shopifyUrl, {
      method: 'GET',
      headers: {
        'X-Shopify-Access-Token': access_token,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = 'Invalid credentials or store URL';
      
      if (response.status === 401) {
        errorMessage = 'Invalid access token';
      } else if (response.status === 404) {
        errorMessage = 'Store not found or invalid URL';
      } else if (response.status === 403) {
        errorMessage = 'Access denied - check API permissions';
      }

      return NextResponse.json({
        valid: false,
        error: errorMessage,
        details: errorText
      });
    }

    const data = await response.json();
    const shop = data.shop;

    const shopInfo: ShopInfo = {
      name: shop.name,
      url: shop.domain,
      currencyCode: shop.currency,
      email: shop.email,
      plan: shop.plan_name ? { displayName: shop.plan_name } : undefined
    };

    return NextResponse.json({
      valid: true,
      shop_info: shopInfo,
      message: 'Connection successful'
    });

  } catch (error) {
    console.error('Shopify connection test error:', error);
    return NextResponse.json(
      { 
        valid: false, 
        error: 'Connection test failed', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      },
      { status: 500 }
    );
  }
}