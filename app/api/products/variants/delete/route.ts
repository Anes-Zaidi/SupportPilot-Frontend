import { NextResponse } from "next/server";
import { PrivateSupabaseClient } from "../../../../lib/api/privateSupabaseClient";
import { verifyBusinessOwnership } from "../../../../lib/business/verifyBusinessOwnership";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { DeleteProductVariantRequest } from "@/app/lib/types/products.types";

// Delete a product variant by id with business ownership verification
export async function DELETE(req: Request) {
  try {
    const requestData: DeleteProductVariantRequest = await req.json();

    const product_variant_id = parseInt(
      requestData.product_variant_id as string
    );
    const product_id = parseInt(requestData.product_id as string);
    const business_id = parseInt(requestData.business_id as string);
    const author_id = requestData.author_id;

    if (!author_id || !business_id || !product_id || !product_variant_id) {
      return NextResponse.json(
        createErrorResponse(
          "Author ID, Business ID, Product ID, and Variant ID are required"
        ),
        { status: 400 }
      );
    }

    await verifyBusinessOwnership(business_id, author_id);

    // Ensure the variant belongs to the product and business before deleting
    const { data: existingVariant, error: fetchError } =
      await PrivateSupabaseClient.from("product_variant")
        .select("id, product_id, business_id")
        .eq("id", product_variant_id)
        .eq("product_id", product_id)
        .eq("business_id", business_id)
        .maybeSingle();

    if (fetchError) {
      throw new Error(fetchError.message);
    }

    if (!existingVariant) {
      return NextResponse.json(createErrorResponse("Variant not found"), {
        status: 404,
      });
    }

    const { error: deleteError } = await PrivateSupabaseClient.from(
      "product_variant"
    )
      .delete()
      .eq("id", product_variant_id)
      .eq("product_id", product_id)
      .eq("business_id", business_id);

    if (deleteError) {
      console.log("Delete error: ", deleteError);
      throw new Error(deleteError.message);
    }

    return NextResponse.json(
      createSuccessResponse(true, "Variant deleted successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      createErrorResponse(
        error.message || String(error),
        "Failed to delete variant"
      ),
      { status: 500 }
    );
  }
}
