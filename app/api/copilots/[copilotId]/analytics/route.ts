import { NextRequest, NextResponse } from 'next/server';
import { getCurrentSupabaseUser } from '@/app/lib/session';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';

const logger = getLogger('copilot-analytics-api');

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ copilotId: string }> }
) {
  try {
    const { copilotId } = await params;
    
    if (!copilotId) {
      return NextResponse.json(
        createErrorResponse('Copilot ID is required'),
        { status: 400 }
      );
    }

    logger.info('Fetching analytics for copilot', { copilotId });

    // Fetch analytics data for the specific copilot
    const { data: analytics, error: analyticsError } = await PrivateSupabaseClient
      .from("copilot_analytics")
      .select("*")
      .eq("copilot_id", parseInt(copilotId))
      .single();

    if (analyticsError) {
      // If no analytics record exists, return default values
      if (analyticsError.code === 'PGRST116') {
        logger.info('No analytics data found for copilot, returning default values', { copilotId });
        return NextResponse.json(
          createSuccessResponse({
            copilot_id: parseInt(copilotId),
            messages_number: 0,
            business_id: null
          }),
          { status: 200 }
        );
      }
      
      logger.error('Error fetching copilot analytics:', analyticsError);
      return NextResponse.json(
        createErrorResponse(`Failed to fetch analytics data: ${analyticsError.message}`),
        { status: 500 }
      );
    }

    logger.info('Successfully fetched analytics data', { copilotId, messagesNumber: analytics.messages_number });

    return NextResponse.json(
      createSuccessResponse(analytics),
      { status: 200 }
    );

  } catch (error: any) {
    logger.error('Unexpected error in copilot analytics API:', error);
    return NextResponse.json(
      createErrorResponse(error.message || 'Failed to fetch analytics data'),
      { status: 500 }
    );
  }
}
