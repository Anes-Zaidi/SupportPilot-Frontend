import { NextResponse } from "next/server";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { redis } from "@/app/lib/redis";
import { FacebookPageSelectionRequest } from "@/app/lib/types/facebook.types";
import { verifyBusinessOwnership } from "@/app/lib/business/verifyBusinessOwnership";
import { verifyIfFacebookIsLinked } from "@/app/lib/channels/verifyIfFacebookIsLinked";
import { createFacebookChannel } from "@/app/lib/channels/createFacebookChannel";
import { subscribeToFacebook } from "@/app/lib/channels/subscribe";
import { FacebookPage } from "@/app/lib/types/types";

export async function POST(req: Request) {
  try {
    const body: FacebookPageSelectionRequest = await req.json();
    const {
      business_id,
      page_id,
      retrival_key,
      page_name,
      user_id,
      page_picture,
      copilot_id,
    } = body;

    if (!business_id || !page_id || !retrival_key || !page_name || !user_id) {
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

    // Verify if Facebook is already linked
    const facebookIsLinked = await verifyIfFacebookIsLinked(businessId);
    if (facebookIsLinked) {
      return NextResponse.json(createErrorResponse("Facebook is already linked"), {
        status: 400,
      });
    }

    // Get access tokens from Redis
    const pagesAccessTokensData = await redis.get(retrival_key);
    if (!pagesAccessTokensData) {
      return NextResponse.json(
        createErrorResponse("Pages access tokens not found"),
        { status: 404 }
      );
    }

    const pageData = Object.values(pagesAccessTokensData).find(
      (page: any) => page.id === page_id
    );
    if (!pageData) {
      return NextResponse.json(createErrorResponse("Page access token not found"), {
        status: 404,
      });
    }

    const facebookPage: FacebookPage = {
      id: page_id,
      name: page_name,
      picture: page_picture || "",
      access_token: pageData.access_token,
    };

    // Create the channel
    await createFacebookChannel(facebookPage, business_id, copilot_id, user_id);

    // Subscribe to the page
    const subscribeResponse = await subscribeToFacebook(
      page_id,
      pageData.access_token
    );
    if (!subscribeResponse.success) {
      return NextResponse.json(
        createErrorResponse(
          `Failed to subscribe to page: ${subscribeResponse.error_message}`
        ),
        { status: 500 }
      );
    }

    return NextResponse.json(
      createSuccessResponse("Facebook page connected successfully"),
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error connecting Facebook page:", error);
    return NextResponse.json(
      createErrorResponse(
        `Failed to connect Facebook page: ${error.message || String(error)}`
      ),
      { status: 500 }
    );
  }
}
