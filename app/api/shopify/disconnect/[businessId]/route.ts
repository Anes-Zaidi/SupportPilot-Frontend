import { NextRequest, NextResponse } from "next/server";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ businessId: string }> }
) {
  try {
    const { businessId } = await params;

    if (!businessId) {
      return NextResponse.json(createErrorResponse("Business ID is required"));
    }

    // Delete the integration
    const { error } = await PrivateSupabaseClient.from("integrations")
      .delete()
      .eq("business_id", parseInt(businessId))
      .eq("platform", "shopify");

    if (error) {
      console.error("Database delete error:", error);
      return NextResponse.json(
        createErrorResponse("Failed to disconnect integration")
      );
    }

    return NextResponse.json(
      createSuccessResponse("Integration disconnected successfully")
    );
  } catch (error) {
    console.error("Disconnect error:", error);
    return NextResponse.json(
      createErrorResponse("Failed to disconnect integration")
    );
  }
}
