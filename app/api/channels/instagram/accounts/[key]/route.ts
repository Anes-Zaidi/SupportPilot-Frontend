import { NextResponse } from "next/server";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { redis } from "@/app/lib/redis";
import { InstagramAccountMetadata } from "@/app/lib/types/instagram.types";
import { v4 as uuidv4 } from "uuid";

const FB_GRAPH_VERSION = "v23.0";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await params;

    // Get payload from Redis
    const value = await redis.get(key);
    if (!value) {
      return NextResponse.json(createErrorResponse("Payload not found in Redis"), {
        status: 404,
      });
    }

    let payload;
    try {
      // Handle case where value might already be parsed
      if (typeof value === "string") {
        payload = JSON.parse(value);
      } else if (typeof value === "object" && value !== null) {
        payload = value; // Already an object
      } else {
        throw new Error(`Unexpected value type: ${typeof value}`);
      }
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      console.error("Value that failed to parse:", value);
      return NextResponse.json(
        createErrorResponse(`Invalid JSON in Redis: ${parseError}`),
        { status: 500 }
      );
    }
    const longToken = payload?.long_token;

    if (!longToken) {
      return NextResponse.json(
        createErrorResponse("Long token not found in payload"),
        { status: 400 }
      );
    }

    const accountRetrievalKey = uuidv4().replace(/-/g, "");
    const accountsMetadata: InstagramAccountMetadata[] = [];
    const accountsAccessTokens: {
      id: string;
      access_token: string;
      page_id: string;
    }[] = [];

    // Use pre-fetched Instagram accounts from Redis payload
    const instagramAccounts = payload?.instagram_accounts || [];

    if (instagramAccounts.length === 0) {
      return NextResponse.json(
        createSuccessResponse(
          { accountsMetadata: [], accountRetrievalKey },
          "No Instagram accounts found"
        ),
        { status: 200 }
      );
    }

    // Process pre-fetched Instagram accounts
    for (const instagramAccount of instagramAccounts) {
      const accountId = instagramAccount.instagram_account.id;
      const accountName = instagramAccount.instagram_account.username; // Use username as name
      const picture = instagramAccount.instagram_account.profile_picture_url;
      const pageId = instagramAccount.page_id; // Store the page_id

      // Find the corresponding page to get the access token
      const page = payload?.pages?.find(
        (p: any) => p.id === instagramAccount.page_id
      );
      const accessToken = page?.access_token;

      if (accountName && accessToken) {
        accountsAccessTokens.push({
          id: accountId,
          access_token: accessToken,
          page_id: pageId,
        });

        accountsMetadata.push({
          id: accountId,
          name: accountName,
          picture,
        });
      }
    }

    // Store access tokens in Redis for 10 minutes
    await redis.set(accountRetrievalKey, JSON.stringify(accountsAccessTokens), {
      ex: 600,
    });

    return NextResponse.json(
      createSuccessResponse(
        { accountsMetadata, accountRetrievalKey },
        "Instagram accounts retrieved successfully"
      ),
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error in Instagram accounts route:", error);
    return NextResponse.json(
      createErrorResponse(
        `Failed to get payload from Redis: ${error.message || String(error)}`
      ),
      { status: 500 }
    );
  }
}
