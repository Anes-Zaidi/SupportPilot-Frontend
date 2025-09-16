import { NextResponse } from "next/server";
import { PrivateSupabaseClient } from "../../../lib/api/privateSupabaseClient";
import { verifyBusinessOwnership } from "../../../lib/business/verifyBusinessOwnership";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import {
  CreateProductWithVariantsRequest,
  VariantType,
} from "@/app/lib/types/products.types";
import { storeProductEmbedding } from "@/app/lib/api/embedd";

function capitalize(word: string): string {
  if (!word) return word;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export async function POST(req: Request) {
  try {
    const requestData: CreateProductWithVariantsRequest = await req.json();

    const product = requestData.product;
    const variants: VariantType[] = requestData.variants || [];

    if (!product) {
      return NextResponse.json(
        createErrorResponse("Product payload is required", "Invalid request"),
        { status: 400 }
      );
    }

    const author_id = product.author_id as string | undefined;
    const business_id = parseInt(product.business_id as string);

    if (!author_id || !business_id || Number.isNaN(business_id)) {
      return NextResponse.json(
        createErrorResponse("Author ID and Business ID are required"),
        { status: 400 }
      );
    }

    // Verify ownership
    await verifyBusinessOwnership(business_id, author_id);

    // Prepare product payload (ensure numeric types)
    const productPayload: Record<string, any> = { ...product, business_id };

    if (productPayload.price !== undefined) {
      productPayload.price = Number(productPayload.price);
    }

    // Insert product
    const { data: insertedProduct, error: insertError } =
      await PrivateSupabaseClient.from("product")
        .insert(productPayload)
        .select("*")
        .single();

    if (insertError) {
      throw new Error(insertError.message);
    }

    // Insert variant option types and values
    for (const variant of variants) {
      if (!variant?.name) continue;
      const name = String(variant.name);
      const capitalized = capitalize(name);
      const slug = name.toLowerCase();

      const { data: insertedType, error: typeError } =
        await PrivateSupabaseClient.from("variant_option_type")
          .insert({ name: capitalized, slug, product_id: insertedProduct.id })
          .select("*")
          .single();

      if (typeError) {
        throw new Error(typeError.message);
      }

      const values = Array.isArray(variant.value) ? variant.value : [];
      for (const value of values) {
        const { error: valueError } = await PrivateSupabaseClient.from(
          "variant_option_value"
        ).insert({ variant_option_type_id: insertedType.id, value });
        if (valueError) {
          throw new Error(valueError.message);
        }
      }
    }

    return NextResponse.json(
      createSuccessResponse(insertedProduct, "Product created successfully"),
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      createErrorResponse(
        error.message || String(error),
        "Failed to create product"
      ),
      { status: 400 }
    );
  }
}
