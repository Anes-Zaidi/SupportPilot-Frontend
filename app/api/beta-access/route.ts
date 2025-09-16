import { NextRequest, NextResponse } from "next/server";
import {PrivateSupabaseClient} from "@/app/lib/api/privateSupabaseClient";
import logger from "@/app/core/logger";
import { ApiResponse } from "@/app/lib/api/response";

export async function PATCH(request: NextRequest) {
  try {
    // Get the current user
    const user_id = request.nextUrl.searchParams.get('user_id');
    logger.info('Beta access request for user:', user_id);
    
    if (!user_id) {
      logger.error('Unauthorized request for beta access');
      return NextResponse.json(
        ApiResponse.error("Unauthorized"),
        { status: 401 }
      );
    }

    // Update the user's profile to request beta access
    const { data, error } = await PrivateSupabaseClient
      .from('profile')
      .update({ 
        requested_beta_access: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', user_id)
      .select()
      .single();

    if (error) {
      logger.error('Error requesting beta access:', error);
      return NextResponse.json(
        ApiResponse.error("Failed to request beta access"),
        { status: 500 }
      );
    }

    logger.info('Beta access requested successfully:', data);

    return NextResponse.json(
      ApiResponse.success({
        message: "Beta access requested successfully",
        data
      }),
      { status: 200 }
    );

  } catch (error) {
    logger.error('Unexpected error in beta access request:', error);
    return NextResponse.json(
      ApiResponse.error("Internal server error"),
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const user_id = request.nextUrl.searchParams.get('user_id');
    logger.info('Beta access status request for user:', user_id);
    if (!user_id) {
      logger.error('Unauthorized request for beta access status');
      return NextResponse.json(
        ApiResponse.error("Unauthorized"),
        { status: 401 }
      );
    }

    const { data, error } = await PrivateSupabaseClient
      .from('profile')
      .select('requested_beta_access, beta_access_granted')
      .eq('id', user_id)
      .single();

    if (error) {
      logger.error('Error fetching beta access status:', error);
      return NextResponse.json(
        ApiResponse.error("Failed to fetch beta access status"),
        { status: 500 }
      );
    }

    logger.info('Beta access status fetched successfully:', data);

    return NextResponse.json(
      ApiResponse.success({
        requestedBetaAccess: data?.requested_beta_access || false,
        betaAccessGranted: data?.beta_access_granted || false
      }),
      { status: 200 }
    );

  } catch (error) {
    logger.error('Unexpected error fetching beta access status:', error);
    return NextResponse.json(
      ApiResponse.error("Internal server error"),
      { status: 500 }
    );
  }
}
