import { NextResponse } from "next/server";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { getProductById as verifyAndGetProduct } from "@/app/lib/products/getProductByID";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const productIdParam = searchParams.get("product_id");
    const businessIdParam = searchParams.get("business_id");
    const userId = searchParams.get("user_id");
    const includeVariants = searchParams.get("include_variants");
    const includeProductVariants = searchParams.get("include_product_variants");

    if (!productIdParam || !businessIdParam || !userId) {
      return NextResponse.json(
        createErrorResponse(
          "product_id, business_id and user_id are required",
          "Invalid request"
        ),
        { status: 400 }
      );
    }

    const product_id = parseInt(productIdParam as string);
    const business_id = parseInt(businessIdParam as string);
    if (Number.isNaN(product_id) || Number.isNaN(business_id)) {
      return NextResponse.json(
        createErrorResponse("product_id and business_id must be valid numbers"),
        { status: 400 }
      );
    }

    // Verify ownership and fetch product base
    const product = await verifyAndGetProduct(
      product_id,
      business_id,
      userId as string
    );

    // Optionally include variant option types and values
    if (includeVariants && includeVariants !== "false") {
      const { data: types, error: typesError } =
        await PrivateSupabaseClient.from("variant_option_type")
          .select("*")
          .eq("product_id", product_id);

      if (typesError) throw new Error(typesError.message);

      const variants: any[] = [];
      for (const type of types || []) {
        const { data: values, error: valuesError } =
          await PrivateSupabaseClient.from("variant_option_value")
            .select("*")
            .eq("variant_option_type_id", (type as any).id);
        if (valuesError) throw new Error(valuesError.message);
        variants.push({
          enabled: true,
          name: (type as any).name,
          value: (values || []).map((v: any) => v.value),
        });
      }
      (product as any).variants = variants;
    }

    // Optionally include product variants
    if (includeProductVariants && includeProductVariants !== "false") {
      const { data: productVariants, error: pvError } =
        await PrivateSupabaseClient.from("product_variant")
          .select("*")
          .eq("product_id", product_id);
      if (pvError) throw new Error(pvError.message);
      (product as any).product_variants = productVariants || [];
    }

    return NextResponse.json(
      createSuccessResponse(product, "Product fetched successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      createErrorResponse(error.message || String(error), "Failed to get product"),
      { status: 400 }
    );
  }
}
