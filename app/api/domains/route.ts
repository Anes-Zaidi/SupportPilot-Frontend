import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';

const logger = getLogger("DomainsAPI");

interface DomainData {
  domain: string;
  copilot_id: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { domain, copilot_id } = body as DomainData;

    // Validate required fields
    if (!domain || !copilot_id) {
      return NextResponse.json(
        createErrorResponse("Domain and copilot_id are required"),
        { status: 400 }
      );
    }

    // Basic domain validation
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.([a-zA-Z]{2,}|[a-zA-Z]{2,}\.[a-zA-Z]{2,})$/;
    if (!domainRegex.test(domain.trim())) {
      return NextResponse.json(
        createErrorResponse("Invalid domain format"),
        { status: 400 }
      );
    }

    logger.info('Upserting domain', { domain: domain.trim(), copilot_id });

    const c_id = parseInt(copilot_id)

    // First, try to update the existing record
    const { data: updateData, error: updateError } = await PrivateSupabaseClient
      .from('business_details')
      .update({ domain: domain.trim() })
      .eq('copilot_id', c_id)
      .select()
      .maybeSingle();

    if (updateError) {
      logger.error('Error updating domain', { error: updateError });
      return NextResponse.json(
        createErrorResponse(`Failed to save domain: ${updateError.message}`),
        { status: 500 }
      );
    }

    // If update didn't affect any rows, the record doesn't exist
    // In this case, we need to get business_id from copilot_config and insert
    if (!updateData) {
      logger.info('Business details record not found, fetching business_id from copilot_config');
      
      // Get business_id from copilot_config
      const { data: copilotConfig, error: copilotError } = await PrivateSupabaseClient
        .from('copilot_config')
        .select('business_id')
        .eq('id', c_id)
        .single();

      if (copilotError || !copilotConfig) {
        logger.error('Error fetching copilot config', { error: copilotError });
        return NextResponse.json(
          createErrorResponse("Copilot not found. Please ensure the copilot exists."),
          { status: 404 }
        );
      }

      // Insert new business_details record
      const { data: insertData, error: insertError } = await PrivateSupabaseClient
        .from('business_details')
        .insert({
          copilot_id: c_id,
          business_id: copilotConfig.business_id,
          domain: domain.trim()
        })
        .select()
        .single();

      if (insertError) {
        logger.error('Error inserting domain', { error: insertError });
        return NextResponse.json(
          createErrorResponse(`Failed to save domain: ${insertError.message}`),
          { status: 500 }
        );
      }

      logger.info('Domain saved successfully (inserted)', { domain: insertData.domain, copilot_id });
      return NextResponse.json(
        createSuccessResponse(insertData, "Domain saved successfully"),
        { status: 200 }
      );
    }

    logger.info('Domain saved successfully (updated)', { domain: updateData.domain, copilot_id });

    return NextResponse.json(
      createSuccessResponse(updateData, "Domain saved successfully"),
      { status: 200 }
    );

  } catch (error) {
    logger.error('Unexpected error saving domain', { 
      error: error instanceof Error ? error.message : String(error) 
    });
    
    return NextResponse.json(
      createErrorResponse("Internal server error"),
      { status: 500 }
    );
  }
}
