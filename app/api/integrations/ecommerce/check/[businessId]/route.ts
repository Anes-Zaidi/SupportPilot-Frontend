import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { ApiResponse } from '@/app/lib/api/response';

// E-commerce platforms that are mutually exclusive
const ECOMMERCE_PLATFORMS = ['shopify', 'woocommerce', 'youcan'];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  try {
    const { businessId } = await params;

    if (!businessId) {
      return NextResponse.json(ApiResponse.error('Business ID is required'));
    }

    // Check for existing e-commerce integrations
    const { data: existingIntegrations, error } = await PrivateSupabaseClient
      .from('integrations')
      .select('id, platform, created_at, updated_at, store_url')
      .eq('business_id', parseInt(businessId))
      .in('platform', ECOMMERCE_PLATFORMS);

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(ApiResponse.error('Failed to check integrations'));
    }

    const hasEcommerceIntegration = existingIntegrations && existingIntegrations.length > 0;
    const currentPlatform = hasEcommerceIntegration ? existingIntegrations[0].platform : null;

    return NextResponse.json(ApiResponse.success({
      hasEcommerceIntegration,
      currentPlatform,
      integration: hasEcommerceIntegration ? existingIntegrations[0] : null,
      availablePlatforms: hasEcommerceIntegration ? [] : ECOMMERCE_PLATFORMS
    }));

  } catch (error) {
    console.error('Check integrations error:', error);
    return NextResponse.json(ApiResponse.error(
      'Failed to check integrations',
      error instanceof Error ? error.message : 'Unknown error'
    ));
  }
}
