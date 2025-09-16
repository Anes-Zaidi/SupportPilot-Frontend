import { NextRequest, NextResponse } from "next/server";
import { encrypt } from "@/app/lib/encryption";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import axios from "axios";
import { ECOMMERCE_PLATFORMS } from "@/app/core/config";

interface ConnectRequest {
  store_url: string;
  access_token: string;
  api_version?: string;
  scopes?: string[];
}

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get("business_id");

    if (!businessId) {
      return NextResponse.json(createErrorResponse("Business ID is required"), {
        status: 400,
      });
    }

    const {
      store_url,
      access_token,
      api_version = "2025-07",
      scopes = [
        "read_products",
        "write_orders",
        "read_orders",
        "read_customers",
        "write_customers",
      ],
    }: ConnectRequest = await request.json();

    if (!store_url || !access_token) {
      return NextResponse.json(
        createErrorResponse("Store URL and access token are required"),
        { status: 400 }
      );
    }

    // Clean up store URL
    const cleanStoreUrl = store_url
      .replace(/^https?:\/\//, "")
      .replace(/\/$/, "");

    // Test connection first
    const testResponse = await axios.post(
      `${request.nextUrl.origin}/api/shopify/test-connection`,
      {
        store_url: cleanStoreUrl,
        access_token,
        api_version,
      }
    );

    const testResult = testResponse.data;

    if (!testResult.valid) {
      return NextResponse.json(createErrorResponse(testResult.error), {
        status: 400,
      });
    }

    // Encrypt sensitive data
    const encryptedToken = encrypt(access_token);

    // Check for existing e-commerce integrations (not just Shopify)
    const { data: existingEcommerceIntegrations, error: checkError } =
      await PrivateSupabaseClient.from("integrations")
        .select("*")
        .eq("business_id", parseInt(businessId))
        .in("platform", ECOMMERCE_PLATFORMS);

    if (checkError) {
      console.error("Database check error:", checkError);
      return NextResponse.json(
        createErrorResponse("Failed to check existing integrations"),
        { status: 500 }
      );
    }

    // Check if there's already an e-commerce integration with a different platform
    const existingNonShopifyIntegration = existingEcommerceIntegrations?.find(
      (integration) => integration.platform !== "shopify"
    );

    if (existingNonShopifyIntegration) {
      return NextResponse.json(
        createErrorResponse(
          `This business already has a ${existingNonShopifyIntegration.platform} integration. Only one e-commerce platform can be connected per business. Please disconnect the existing integration first.`
        ),
        { status: 409 }
      );
    }

    // Check if Shopify integration already exists
    const existingShopifyIntegration = existingEcommerceIntegrations?.find(
      (integration) => integration.platform === "shopify"
    );

    let result;

    if (existingShopifyIntegration) {
      // Update existing Shopify integration
      const { data, error } = await PrivateSupabaseClient.from("integrations")
        .update({
          access_token: encryptedToken,
          api_key: encryptedToken, // Using same for now
          store_url: cleanStoreUrl,
          api_version,
          scopes,
          api_endpoint: `https://${cleanStoreUrl}/admin/api/${api_version}`,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingShopifyIntegration.id)
        .select()
        .single();

      if (error) {
        console.error("Database update error:", error);
        return NextResponse.json(
          createErrorResponse("Failed to update integration"),
          { status: 500 }
        );
      }
      result = data;
    } else {
      // Create new integration
      const { data, error } = await PrivateSupabaseClient.from("integrations")
        .insert({
          business_id: parseInt(businessId),
          platform: "shopify",
          access_token: encryptedToken,
          api_key: encryptedToken, // Using same for now
          store_url: cleanStoreUrl,
          api_version,
          scopes,
          api_endpoint: `https://${cleanStoreUrl}/admin/api/${api_version}`,
        })
        .select()
        .single();

      if (error) {
        console.error("Database insert error:", error);
        return NextResponse.json(
          createErrorResponse("Failed to save integration"),
          { status: 500 }
        );
      }
      result = data;
    }

    return NextResponse.json(
      createSuccessResponse({
        integration: {
          id: result.id,
          business_id: result.business_id,
          store_url: result.store_url,
          api_version: result.api_version,
          scopes: result.scopes,
          created_at: result.created_at,
          updated_at: result.updated_at,
        },
        shop_info: testResult.shop_info,
      })
    );
  } catch (error) {
    console.error("Shopify connect error:", error);
    return NextResponse.json(
      createErrorResponse(
        "Failed to connect store",
        error instanceof Error ? error.message : "Unknown error"
      ),
      { status: 500 }
    );
  }
}
