import { NextRequest, NextResponse } from 'next/server';
import { getCurrentSupabaseUser } from '@/app/lib/session';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';

const logger = getLogger('business-copilots-api');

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

    logger.info('Fetching all copilots with analytics for business', { businessId });

    // Fetch all copilots for the business with their analytics data
    const { data: copilotsWithAnalytics, error: copilotsError } = await PrivateSupabaseClient
      .from("copilot_config")
      .select(`
        *,
        copilot_analytics (
          messages_number
        )
      `)
      .eq("business_id", parseInt(businessId))
      .order("created_at", { ascending: false });

    if (copilotsError) {
      logger.error('Error fetching copilots with analytics:', copilotsError);
      return NextResponse.json(
        createErrorResponse(`Failed to fetch copilots: ${copilotsError.message}`),
        { status: 500 }
      );
    }

    // Transform the data to match the expected format
    const transformedCopilots = copilotsWithAnalytics.map(copilot => ({
      id: copilot.id.toString(),
      name: copilot.name || 'Unnamed Copilot',
      description: copilot.task_description || 'AI-powered customer service assistant',
      status: copilot.is_active ? 'active' : 'inactive',
      lastUpdated: copilot.created_at,
      config: {
        personality: copilot.personalities || [],
        rules: copilot.rules || [],
        copilotName: copilot.name || '',
        taskDescription: copilot.task_description || '',
        languagePreference: copilot.language_preference || 'auto',
        useEmojis: copilot.use_emojis ?? true,
        isActive: copilot.is_active ?? true,
      },
      stats: {
        messages: copilot.copilot_analytics?.[0]?.messages_number || 0 // Real analytics data
      }
    }));

    logger.info('Successfully fetched copilots with analytics', { 
      businessId, 
      copilotsCount: transformedCopilots.length 
    });

    return NextResponse.json(
      createSuccessResponse(transformedCopilots),
      { status: 200 }
    );

  } catch (error: any) {
    logger.error('Unexpected error in business copilots API:', error);
    return NextResponse.json(
      createErrorResponse(error.message || 'Failed to fetch copilots'),
      { status: 500 }
    );
  }
}
