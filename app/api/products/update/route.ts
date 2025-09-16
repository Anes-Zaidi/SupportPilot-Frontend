import { NextResponse } from "next/server";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { verifyBusinessOwnership } from "@/app/lib/business/verifyBusinessOwnership";
import { getProductById } from "@/app/lib/products/getProductByID";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";

export async function PUT(req: Request) {
  try {
    const data: any = await req.json();

    const business_id = parseInt(data.business_id as string);
    const author_id = data.author_id;
    const product_id = parseInt(data.product_id as string);

    // Validate required IDs
    if (!author_id || !business_id || !product_id) {
      return NextResponse.json(
        createErrorResponse(
          `Author ID, Business ID, and Product ID are required ${author_id} ${business_id} ${product_id}`
        ),
        { status: 400 }
      );
    }

    // Verify ownership and fetch product
    await verifyBusinessOwnership(business_id, author_id);
    const product = await getProductById(product_id, business_id, author_id);
    if (!product) {
      return NextResponse.json(createErrorResponse("Product not found"), {
        status: 404,
      });
    }

    const productData = product as any;

    // Handle variants update if provided
    const variantsData = data.variants;
    if (variantsData && Array.isArray(variantsData)) {
      try {
        // Fetch existing variant types
        const { data: existingTypes } = await PrivateSupabaseClient.from(
          "variant_option_type"
        )
          .select("*")
          .eq("product_id", productData.id);

        const existingNames = existingTypes?.map((t) => t.name) || [];

        // Delete or update existing types
        for (const type of existingTypes || []) {
          if (!variantsData.find((v) => v.name === type.name)) {
            await PrivateSupabaseClient.from("variant_option_type")
              .delete()
              .eq("id", (type as any).id);
          } else {
            // Sync values
            const { data: existingValues } = await PrivateSupabaseClient.from(
              "variant_option_value"
            )
              .select("*")
              .eq("variant_option_type_id", (type as any).id);

            const existingValNames = existingValues?.map((v) => v.value) || [];
            const newVals =
              variantsData.find((v) => v.name === type.name)?.value || [];

            // Delete removed values
            for (const val of existingValNames) {
              if (!newVals.includes(val)) {
                await PrivateSupabaseClient.from("variant_option_value")
                  .delete()
                  .eq("variant_option_type_id", (type as any).id)
                  .eq("value", val);
              }
            }
            // Insert new values
            for (const val of newVals) {
              if (!existingValNames.includes(val)) {
                await PrivateSupabaseClient.from("variant_option_value").insert(
                  [{ variant_option_type_id: (type as any).id, value: val }]
                );
              }
            }
          }
        }

        // Create new types
        for (const variant of variantsData) {
          if (!existingNames.includes(variant.name)) {
            const { data: newType } = await PrivateSupabaseClient.from(
              "variant_option_type"
            ).insert([{ name: variant.name, product_id: productData.id }]);
            // @ts-ignore
            const typeId = newType?.[0]?.id;
            if (typeId) {
              for (const val of variant.value || []) {
                await PrivateSupabaseClient.from("variant_option_value").insert(
                  [{ variant_option_type_id: typeId, value: val }]
                );
              }
            }
          }
        }
      } catch (err: any) {
        console.error("Error updating variants:", err);
        // continue with product update
      }
    }

    // Prepare fields to update
    const updatedFields: Record<string, any> = {};
    for (const key of Object.keys(product)) {
      if (["id", "business_id", "author_id"].includes(key)) continue;
      if (data[key] !== undefined) {
        updatedFields[key] = data[key];
      }
    }

    // Push update
    await PrivateSupabaseClient.from("product")
      .update(updatedFields)
      .eq("id", product_id);

    return NextResponse.json(
      createSuccessResponse(updatedFields, "Product updated successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      createErrorResponse(error.message, "Failed to update product"),
      { status: 400 }
    );
  }
}
