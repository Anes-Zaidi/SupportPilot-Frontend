import { NextResponse } from "next/server";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { redis } from "@/app/lib/redis";
import { InstagramAccountSelectionRequest } from "@/app/lib/types/instagram.types";
import { verifyBusinessOwnership } from "@/app/lib/business/verifyBusinessOwnership";
import { verifyIfInstagramIsLinked } from "@/app/lib/channels/verifyIfInstagramIsLinked";
import { createInstagramChannel } from "@/app/lib/channels/createInstagramChannel";
import { subscribeToInstagram } from "@/app/lib/channels/instagram-subscribe";
import { InstagramAccountData } from "@/app/lib/types/instagram.types";

export async function POST(req: Request) {
  try {
    const body: InstagramAccountSelectionRequest = await req.json();
    const {
      business_id,
      account_id,
      retrival_key,
      account_name,
      user_id,
      account_picture,
    } = body;

    if (
      !business_id ||
      !account_id ||
      !retrival_key ||
      !account_name ||
      !user_id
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

    // Verify if Instagram is already linked
    const instagramIsLinked = await verifyIfInstagramIsLinked(businessId);
    if (instagramIsLinked) {
      return NextResponse.json(createErrorResponse("Instagram is already linked"), {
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

    const accountData = Object.values(accountsAccessTokensData).find(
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

    // For Instagram messaging, we need the Facebook page access token, not the Instagram account token
    // The page access token is stored in the page data from the Facebook OAuth flow
    const pageAccessToken = accountData.page_access_token;

    if (!pageAccessToken) {
      return NextResponse.json(
        createErrorResponse(
          "Facebook page access token not found. Instagram messaging requires the page access token."
        ),
        { status: 400 }
      );
    }

    const instagramAccount: InstagramAccountData = {
      id: account_id,
      name: account_name,
      picture: account_picture || "",
      access_token: pageAccessToken, // Use Facebook page access token for Instagram messaging
    };

    // Create the channel with page_id and Facebook page access token
    await createInstagramChannel(
      instagramAccount,
      business_id,
      user_id,
      pageId
    );

    // Subscribe to the Instagram account using the Instagram account ID
    const subscribeResponse = await subscribeToInstagram(
      account_id,
      pageAccessToken
    );
    if (!subscribeResponse.success) {
      return NextResponse.json(
        createErrorResponse(
          `Failed to subscribe to account: ${subscribeResponse.error_message}`
        ),
        { status: 500 }
      );
    }

    return NextResponse.json(
      createSuccessResponse("Instagram account connected successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error connecting Instagram account:", error);
    return NextResponse.json(
      createErrorResponse(
        `Failed to connect Instagram account: ${error.message || String(error)}`
      ),
      { status: 500 }
    );
  }
}
