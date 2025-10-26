import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';

const logger = getLogger('business-user-api');

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  try {
    const { businessId } = await params;
    
    if (!businessId) {
      return NextResponse.json(
        createErrorResponse('Business ID is required'),
        { status: 400 }
      );
    }

    logger.info('Fetching business user info', { businessId });

    // Fetch business author_id
    const { data: business, error: businessError } = await PrivateSupabaseClient
      .from("business")
      .select("author_id")
      .eq("id", parseInt(businessId))
      .single();

    if (businessError) {
      logger.error('Error fetching business:', businessError);
      return NextResponse.json(
        createErrorResponse(`Failed to find business: ${businessError.message}`),
        { status: 404 }
      );
    }

    logger.info('Successfully fetched business user info', { businessId, authorId: business.author_id });

    return NextResponse.json(
      createSuccessResponse({ author_id: business.author_id }),
      { status: 200 }
    );

  } catch (error: any) {
    logger.error('Unexpected error in business user API:', error);
    return NextResponse.json(
      createErrorResponse(error.message || 'Failed to fetch business user info'),
      { status: 500 }
    );
  }
}
