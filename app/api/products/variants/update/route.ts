import { NextResponse } from "next/server";
import { PrivateSupabaseClient } from "../../../../lib/api/privateSupabaseClient";
import { verifyBusinessOwnership } from "../../../../lib/business/verifyBusinessOwnership";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { UpdateProductVariantRequest } from "@/app/lib/types/products.types";

export async function PUT(req: Request) {
  try {
    const data: UpdateProductVariantRequest = await req.json();

    const business_id = parseInt(data.business_id as string);
    const product_id = parseInt(data.product_id as string);
    const user_id = data.user_id as string;

    if (!business_id || !product_id || !user_id) {
      return NextResponse.json(
        createErrorResponse("business_id, product_id and user_id are required"),
        { status: 400 }
      );
    }

    // Verify business ownership before any data changes
    await verifyBusinessOwnership(business_id, user_id);

    // Resolve product_variant row to update
    let productVariantId: number | null = null;
    if (data.product_variant_id) {
      productVariantId = parseInt(String(data.product_variant_id));
    } else {
      // Fallback: find the first variant of this product that matches the provided description (if any)
      // In a real setup, the FE should always send the product_variant_id
      const { data: pv, error: pvErr } = await PrivateSupabaseClient.from(
        "product_variant"
      )
        .select("id")
        .eq("product_id", product_id)
        .limit(1)
        .maybeSingle();
      if (pvErr) throw new Error(pvErr.message);
      productVariantId = pv?.id ?? null;
    }

    if (!productVariantId) {
      return NextResponse.json(createErrorResponse("Product variant not found"), {
        status: 404,
      });
    }

    // Prepare patch fields for product_variant table
    const patch: Record<string, any> = {};
    if (data.description !== undefined) patch.description = data.description;
    if (data.quantity !== undefined) patch.quantity = Number(data.quantity);
    if (data.is_active !== undefined) patch.is_active = !!data.is_active;

    if (data.variant_options) {
      patch.variant_options = data.variant_options;
    }

    // Update the product_variant core fields
    const { error: updateErr } = await PrivateSupabaseClient.from(
      "product_variant"
    )
      .update(patch)
      .eq("id", productVariantId)
      .eq("product_id", product_id)
      .eq("business_id", business_id);
    if (updateErr) throw new Error(updateErr.message);

    // Return the updated record
    const { data: updated, error: fetchErr } = await PrivateSupabaseClient.from(
      "product_variant"
    )
      .select("*")
      .eq("id", productVariantId)
      .single();
    if (fetchErr) throw new Error(fetchErr.message);

    return NextResponse.json(
      createSuccessResponse(updated, "Variant updated successfully")
    );
  } catch (error: any) {
    return NextResponse.json(
      createErrorResponse(
        error.message || String(error),
        "Failed to update variant"
      ),
      { status: 400 }
    );
  }
}
