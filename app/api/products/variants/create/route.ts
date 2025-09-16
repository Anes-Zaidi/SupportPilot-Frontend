import { NextResponse } from "next/server";
import { PrivateSupabaseClient } from "../../../../lib/api/privateSupabaseClient";
import { verifyBusinessOwnership } from "../../../../lib/business/verifyBusinessOwnership";
import { getProductById } from "../../../../lib/products/getProductByID";
import {
  CreateProductVariantRequest,
  Currency,
} from "@/app/lib/types/products.types";
import { ApiResult } from "@/app/lib/api/response";
import {
  RetrieveProductEmbedding,
  storeProductEmbedding,
} from "@/app/lib/api/embedd";
import { load_product_to_redis } from "@/app/lib/api/redis";
import logger from "@/app/core/logger";

export async function POST(req: Request) {
  try {
    const requestData: CreateProductVariantRequest = await req.json();

    const product_id = parseInt(requestData.product_id as string);
    const business_id = parseInt(requestData.business_id as string);
    const author_id = requestData.author_id;
    const variant_dt = requestData.variant_data;

    const { use_main_price, price, currency, ...variant_data } = variant_dt;

    if (!author_id || !business_id || !product_id) {
      return NextResponse.json(
        ApiResult.error("Author ID, Business ID, and Product ID are required"),
        { status: 400 }
      );
    }

    const business = await verifyBusinessOwnership(business_id, author_id);

    if (!business) {
      return NextResponse.json(ApiResult.error("Business not found"), {
        status: 404,
      });
    }

    const product = await getProductById(product_id, business_id, author_id);

    let variant = {};

    if (use_main_price) {
      variant = {
        business_id,
        product_id,
        ...variant_data,
      };
    } else {
      variant = {
        business_id,
        product_id,
        ...variant_data,
        price: price,
        currency: currency,
      };
    }

    const { error } = await PrivateSupabaseClient.from("product_variant")
      .insert(variant)
      .select()
      .single();
    if (error) {
      throw new Error(error.message);
    }

    const { data: all_variants, error: variants_error } =
      await PrivateSupabaseClient.from("product_variant")
        .select("*")
        .eq("product_id", product_id);
    if (variants_error) {
      throw new Error(variants_error.message);
    }

    const full_product = {
      ...product,
      product_variants: all_variants,
    };

    let result = null;
    try {
      await storeProductEmbedding(product_id, full_product);
      result = await load_product_to_redis(full_product);
      if (result) {
        logger.info("Product loaded to redis successfully");
      } else {
        logger.error("Product not loaded to redis");
      }
    } catch (embedErr: any) {
      logger.warn(
        "Embedding pipeline failed, but variant created:",
        embedErr?.message || String(embedErr)
      );
    }

    return NextResponse.json(
      ApiResult.success("Variant created successfully"),
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      ApiResult.error(
        error.message || String(error),
        "Failed to create variant"
      ),
      { status: 400 }
    );
  }
}
