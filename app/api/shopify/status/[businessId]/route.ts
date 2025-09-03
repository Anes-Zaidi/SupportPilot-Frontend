import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/app/lib/encryption';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';


export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  try {
    const { businessId } = await params;

    if (!businessId) {
      return NextResponse.json(
        { connected: false, error: 'Business ID is required' },
        { status: 400 }
      );
    }

    // Fetch integration from database
    const { data: integration, error } = await PrivateSupabaseClient
      .from('integrations')
      .select('*')
      .eq('business_id', parseInt(businessId))
      .eq('platform', 'shopify')
      .single();

    if (error || !integration) {
      return NextResponse.json({
        connected: false,
        integration: null,
        message: 'No integration found'
      });
    }

    // Test if the connection is still valid
    let connectionValid = false;
    let shopInfo = null;

    try {
      const decryptedToken = decrypt(integration.access_token);
      const testUrl = `https://${integration.store_url}/admin/api/${integration.api_version}/shop.json`;
      
      const response = await fetch(testUrl, {
        method: 'GET',
        headers: {
          'X-Shopify-Access-Token': decryptedToken,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        connectionValid = true;
        shopInfo = {
          name: data.shop.name,
          url: data.shop.domain,
          currencyCode: data.shop.currency,
          email: data.shop.email,
          plan: data.shop.plan_name ? { displayName: data.shop.plan_name } : undefined
        };
      }
    } catch (connectionError) {
      console.error('Connection test failed:', connectionError);
      connectionValid = false;
    }

    // Return integration status without sensitive data
    const safeIntegration = {
      id: integration.id,
      business_id: integration.business_id,
      store_url: integration.store_url,
      api_version: integration.api_version,
      scopes: integration.scopes,
      is_connected: connectionValid,
      created_at: integration.created_at,
      updated_at: integration.updated_at
    };

    return NextResponse.json({
      connected: true,
      integration: safeIntegration,
      shop_info: shopInfo,
      connection_valid: connectionValid
    });

  } catch (error) {
    console.error('Status check error:', error);
    return NextResponse.json(
      { 
        connected: false, 
        error: 'Failed to check integration status',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}