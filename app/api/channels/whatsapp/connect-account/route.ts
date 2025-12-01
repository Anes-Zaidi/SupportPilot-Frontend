import { NextResponse } from "next/server";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { redis } from "@/app/lib/redis";
import { verifyBusinessOwnership } from "@/app/lib/business/verifyBusinessOwnership";
import { verifyIfWhatsAppIsLinked } from "@/app/lib/channels/verifyIfWhatsAppIsLinked";
import { createWhatsAppChannel } from "@/app/lib/channels/createWhatsAppChannel";

export interface WhatsAppAccountSelectionRequest {
  business_id: string;
  account_id: string;
  retrival_key: string;
  account_name: string;
  user_id: string;
  account_picture?: string;
  copilot_id: string;
}

export async function POST(req: Request) {
  try {
    const body: WhatsAppAccountSelectionRequest = await req.json();
    const {
      business_id,
      account_id,
      retrival_key,
      account_name,
      user_id,
      account_picture,
      copilot_id,
    } = body;

    if (
      !business_id ||
      !account_id ||
      !retrival_key ||
      !account_name ||
      !user_id ||
      !copilot_id
    ) {
      return NextResponse.json(createErrorResponse("Missing required fields"), {
        status: 400,
      });
    }

    const businessId = parseInt(business_id);
    if (isNaN(businessId)) {
      return NextResponse.json(createErrorResponse("Invalid business ID"), {
        status: 400,
      });
    }

    // Verify business ownership
    await verifyBusinessOwnership(businessId, user_id);

    // Verify if WhatsApp is already linked
    const whatsappIsLinked = await verifyIfWhatsAppIsLinked(businessId);
    if (whatsappIsLinked) {
      return NextResponse.json(createErrorResponse("WhatsApp is already linked"), {
        status: 400,
      });
    }

    // Get access tokens from Redis
    const accountsAccessTokensData = await redis.get(retrival_key);
    if (!accountsAccessTokensData) {
      return NextResponse.json(
        createErrorResponse("Accounts access tokens not found"),
        { status: 404 }
      );
    }

    // Handle both string and object formats
    let accountsData: any[];
    if (typeof accountsAccessTokensData === "string") {
      accountsData = JSON.parse(accountsAccessTokensData);
    } else if (Array.isArray(accountsAccessTokensData)) {
      accountsData = accountsAccessTokensData;
    } else {
      accountsData = Object.values(accountsAccessTokensData);
    }

    const accountData = accountsData.find(
      (account: any) => account.id === account_id
    );
    if (!accountData) {
      return NextResponse.json(
        createErrorResponse("Account access token not found"),
        { status: 404 }
      );
    }

    // Extract page_id and page access token from account data
    const pageId = accountData.page_id;

    // For WhatsApp messaging, we need the Facebook page access token
    const pageAccessToken = accountData.access_token;

    if (!pageAccessToken) {
      return NextResponse.json(
        createErrorResponse(
          "Facebook page access token not found. WhatsApp messaging requires the page access token."
        ),
        { status: 400 }
      );
    }

    const whatsappAccount = {
      id: account_id,
      name: account_name,
      picture: account_picture || "",
      access_token: pageAccessToken, // Use Facebook page access token for WhatsApp messaging
    };

    // Create the channel with page_id and Facebook page access token
    await createWhatsAppChannel(
      whatsappAccount,
      business_id,
      copilot_id,
      user_id,
      pageId
    );

    return NextResponse.json(
      createSuccessResponse(null, "WhatsApp account connected successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error in WhatsApp connect account route:", error);
    return NextResponse.json(
      createErrorResponse(
        error.message || "Failed to connect WhatsApp account"
      ),
      { status: 500 }
    );
  }
}

