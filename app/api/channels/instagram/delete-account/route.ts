import { NextResponse } from "next/server";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { InstagramAccountUnsubscribeRequest } from "@/app/lib/types/instagram.types";
import { verifyBusinessOwnership } from "@/app/lib/business/verifyBusinessOwnership";
import { deleteInstagramChannel } from "@/app/lib/channels/deleteInstagramChannel";
import { unsubscribeFromInstagram } from "@/app/lib/channels/instagram-subscribe";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ChannelType } from "@/app/lib/types/types";

export async function DELETE(req: Request) {
  try {
    const body: InstagramAccountUnsubscribeRequest = await req.json();
    const { business_id, account_id, user_id } = body;

    if (!business_id || !account_id || !user_id) {
      return NextResponse.json(
        createErrorResponse(
          "Missing required fields: business_id, account_id, and user_id are required"
        ),
        { status: 400 }
      );
    }

    const businessId = parseInt(business_id);
    if (isNaN(businessId)) {
      return NextResponse.json(createErrorResponse("Invalid business ID"), {
        status: 400,
      });
    }

    // Verify business ownership
    await verifyBusinessOwnership(businessId, user_id);

    // Get access token from the channel
    const { data: channels, error } = await PrivateSupabaseClient.from(
      "channels"
    )
      .select("token")
      .eq("business_id", businessId)
      .eq("type", "Instagram" as ChannelType)
      .eq("external_id", account_id);

    if (error) {
      return NextResponse.json(
        createErrorResponse(`Database error: ${error.message}`),
        { status: 500 }
      );
    }

    if (!channels || channels.length === 0) {
      return NextResponse.json(createErrorResponse("Access token not found"), {
        status: 404,
      });
    }

    const accessToken = channels[0].token;

    // Delete the channel
    await deleteInstagramChannel(businessId, account_id);

    // Unsubscribe from the account
    const unsubscribeResponse = await unsubscribeFromInstagram(
      account_id,
      accessToken
    );
    if (!unsubscribeResponse.success) {
      return NextResponse.json(
        createErrorResponse(
          `Failed to unsubscribe from account: ${unsubscribeResponse.error_message}`
        ),
        { status: 500 }
      );
    }

    return NextResponse.json(
      createSuccessResponse("Instagram account deleted successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error deleting Instagram account:", error);
    return NextResponse.json(
      createErrorResponse(
        `Failed to delete Instagram account: ${error.message || String(error)}`
      ),
      { status: 500 }
    );
  }
}
