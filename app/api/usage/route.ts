import { NextRequest, NextResponse } from 'next/server';
import { getCurrentSupabaseUser } from '@/app/lib/session';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';

const logger = getLogger('usage-api');

export async function GET(request: NextRequest) {
  try {
    // Get workspace ID from query parameters
    const { searchParams } = new URL(request.url);
    const workspaceId = searchParams.get('workspaceId');
    
    if (!workspaceId) {
      return NextResponse.json(
        createErrorResponse('Workspace ID is required'),
        { status: 400 }
      );
    }

    logger.info('Fetching usage data for workspace', { workspaceId });



    // Fetch workspace usage data
    const { data: workspaceUsage, error: workspaceUsageError } = await PrivateSupabaseClient
      .from("workspace_usage")
      .select("*")
      .eq("id", workspaceId)
      .single();

    if (workspaceUsageError) {
      logger.error('Error fetching workspace usage:', workspaceUsageError);
      return NextResponse.json(
        createErrorResponse(`Failed to fetch workspace usage data: ${workspaceUsageError.message}`),
        { status: 500 }
      );
    }

    // Combine the data
    const combinedData = {
      id: workspaceId,
      messages: workspaceUsage?.messages,
      messages_limit: workspaceUsage?.messages_limit,
      actions_limit: workspaceUsage?.actions_limit, 
      copilots_number: workspaceUsage?.copilots_number ,
      copilots_limit: workspaceUsage?.copilots_limit,
      knowledge_base_size: workspaceUsage?.knowledge_base_size ,
      knowledge_base_size_limit: workspaceUsage?.knowledge_base_size_limit,
      channels: workspaceUsage?.channels,
      plan_expiration: workspaceUsage?.plan_expiration,
      plan_id: workspaceUsage?.plan_id,
      plan_name: workspaceUsage?.plan_name,
    };

    logger.info('Successfully fetched usage data', { workspaceId });

    return NextResponse.json(
      createSuccessResponse(combinedData),
      { status: 200 }
    );

  } catch (error: any) {
    logger.error('Unexpected error in usage API:', error);
    return NextResponse.json(
      createErrorResponse(error.message || 'Failed to fetch usage data'),
      { status: 500 }
    );
  }
}
