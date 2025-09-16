import { NextResponse } from "next/server";
import { PrivateSupabaseClient } from "../../../lib/api/privateSupabaseClient";
import { verifyBusinessOwnership } from "../../../lib/business/verifyBusinessOwnership";
import { createErrorResponse , createSuccessResponse} from "@/app/lib/api/response";
import { DeleteProductRequest } from "@/app/lib/types/products.types";

export async function DELETE(req: Request) {
  try {
    const requestData: DeleteProductRequest = await req.json();

    const product_id = parseInt(requestData.product_id as string);
    const business_id = parseInt(requestData.business_id as string);
    const author_id = requestData.author_id;

    if (!author_id || !business_id || !product_id) {
      return NextResponse.json(
        createErrorResponse("Author ID, Business ID, and Product ID are required"),
        { status: 400 }
      );
    }

    await verifyBusinessOwnership(business_id, author_id);

    // Ensure the product belongs to the business before deleting
    const { data: existingProduct, error: fetchError } =
      await PrivateSupabaseClient.from("product")
        .select("id, business_id")
        .eq("id", product_id)
        .eq("business_id", business_id)
        .maybeSingle();

    if (fetchError) {
      throw new Error(fetchError.message);
    }

    if (!existingProduct) {
      return NextResponse.json(createErrorResponse("Product not found"), {
        status: 404,
      });
    }

    const { error: deleteError } = await PrivateSupabaseClient.from("product")
      .delete()
      .eq("id", product_id)
      .eq("business_id", business_id);

    if (deleteError) {
      throw new Error(deleteError.message);
    }

    return NextResponse.json(
      createSuccessResponse(true, "Product deleted successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      createErrorResponse(
        error.message || String(error),
        "Failed to delete product"
      ),
      { status: 500 }
    );
  }
}
