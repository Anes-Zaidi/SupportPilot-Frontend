import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';

const logger = getLogger("DomainsAPI");

interface DomainData {
  domain: string;
  business_id: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { domain, business_id } = body as DomainData;

    // Validate required fields
    if (!domain || !business_id) {
      return NextResponse.json(
        createErrorResponse("Domain and business_id are required"),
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

    logger.info('Upserting domain', { domain: domain.trim(), business_id });

    // Upsert domain - update if exists, create if not
    const { data, error } = await PrivateSupabaseClient
      .from('business_details')
      .upsert({
        business_id,
        domain: domain.trim()
      }, {
        onConflict: 'business_id'
      })
      .select()
      .single();

    if (error) {
      logger.error('Error upserting domain', { error: error.message, business_id });
      return NextResponse.json(
        createErrorResponse("Failed to save domain"),
        { status: 500 }
      );
    }

    logger.info('Domain saved successfully', { domain: data.domain, business_id });

    return NextResponse.json(
      createSuccessResponse(data, "Domain saved successfully"),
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
