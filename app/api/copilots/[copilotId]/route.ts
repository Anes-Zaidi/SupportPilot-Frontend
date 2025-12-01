import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';

const logger = getLogger('delete-copilot-api');

export async function DELETE(
  request: NextRequest,
  { params }: { params: { copilotId: string } }
) {
  try {
    const { copilotId } = params;
    
    if (!copilotId) {
      return NextResponse.json(
        createErrorResponse('Copilot ID is required'),
        { status: 400 }
      );
    }

    logger.info('Deleting copilot', { copilotId });

    // First, get the copilot to find the business_id
    const { data: copilot, error: copilotError } = await PrivateSupabaseClient
      .from("copilot_config")
      .select("business_id")
      .eq("id", parseInt(copilotId))
      .single();

    if (copilotError) {
      logger.error('Error fetching copilot:', copilotError);
      return NextResponse.json(
        createErrorResponse(`Failed to find copilot: ${copilotError.message}`),
        { status: 404 }
      );
    }

    // Delete related analytics data first
    const { error: analyticsError } = await PrivateSupabaseClient
      .from("copilot_analytics")
      .delete()
      .eq("copilot_id", parseInt(copilotId));

    if (analyticsError) {
      logger.warn('Error deleting analytics data:', analyticsError);
      // Continue with copilot deletion even if analytics deletion fails
    }

    // Delete related business details
    const { error: businessDetailsError } = await PrivateSupabaseClient
      .from("business_details")
      .delete()
      .eq("copilot_id", parseInt(copilotId));

    if (businessDetailsError) {
      logger.warn('Error deleting business details:', businessDetailsError);
      // Continue with copilot deletion even if business details deletion fails
    }

    // Delete the copilot
    const { error: deleteError } = await PrivateSupabaseClient
      .from("copilot_config")
      .delete()
      .eq("id", parseInt(copilotId));

    if (deleteError) {
      logger.error('Error deleting copilot:', deleteError);
      return NextResponse.json(
        createErrorResponse(`Failed to delete copilot: ${deleteError.message}`),
        { status: 500 }
      );
    }


    const { data: usageRow, error: usageFetchError } = await PrivateSupabaseClient
      .from("workspace_usage")
      .select("copilots_number")
      .eq("id", copilot.business_id)
      .single();

    if (usageFetchError) {
      logger.warn('Error fetching workspace usage row:', usageFetchError);
    } else {
      const nextCopilotCount = Math.max(0, (usageRow?.copilots_number ?? 0) - 1);
      const { error: usageError } = await PrivateSupabaseClient
        .from("workspace_usage")
        .update({ copilots_number: nextCopilotCount })
        .eq("id", copilot.business_id);

      if (usageError) {
        logger.warn('Error updating workspace copilot count:', usageError);
      }
    }

    logger.info('Successfully deleted copilot', { copilotId });

    return NextResponse.json(
      createSuccessResponse({ message: 'Copilot deleted successfully' }),
      { status: 200 }
    );

  } catch (error: any) {
    logger.error('Unexpected error in delete copilot API:', error);
    return NextResponse.json(
      createErrorResponse(error.message || 'Failed to delete copilot'),
      { status: 500 }
    );
  }
}
