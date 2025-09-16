import { NextRequest, NextResponse } from "next/server";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ApiResult } from "@/app/lib/api/response";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { businessId: string } }
) {
  try {
    const businessId = params.businessId;

    if (!businessId) {
      return NextResponse.json(ApiResult.error("Business ID is required"));
    }

    // Delete the integration
    const { error } = await PrivateSupabaseClient.from("integrations")
      .delete()
      .eq("business_id", parseInt(businessId))
      .eq("platform", "shopify");

    if (error) {
      console.error("Database delete error:", error);
      return NextResponse.json(
        ApiResult.error("Failed to disconnect integration")
      );
    }

    return NextResponse.json(
      ApiResult.success("Integration disconnected successfully")
    );
  } catch (error) {
    console.error("Disconnect error:", error);
    return NextResponse.json(
      ApiResult.error("Failed to disconnect integration")
    );
  }
}
