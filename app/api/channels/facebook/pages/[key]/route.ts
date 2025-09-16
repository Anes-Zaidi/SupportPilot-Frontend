import { NextResponse } from "next/server";
import { createErrorResponse , createSuccessResponse } from "@/app/lib/api/response";
import { redis } from "@/app/lib/redis";
import { FacebookPageMetadata } from "@/app/lib/types/facebook.types";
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

    const pageRetrievalKey = uuidv4().replace(/-/g, "");
    const pagesMetadata: FacebookPageMetadata[] = [];
    const pagesAccessTokens: { id: string; access_token: string }[] = [];

    // Get user's pages from Facebook
    const pagesResponse = await fetch(
      `https://graph.facebook.com/${FB_GRAPH_VERSION}/me/accounts?access_token=${longToken}`
    );

    if (!pagesResponse.ok) {
      return NextResponse.json(
        createErrorResponse(`Facebook API error: ${pagesResponse.statusText}`),
        { status: pagesResponse.status }
      );
    }

    const pagesData = await pagesResponse.json();
    const pages = pagesData.data || [];

    // Process each page
    for (const page of pages) {
      const pageId = page.id;
      const accessToken = page.access_token;

      // Get page picture
      let picture: string | undefined;
      try {
        const picResponse = await fetch(
          `https://graph.facebook.com/${FB_GRAPH_VERSION}/${pageId}?fields=picture&access_token=${accessToken}`
        );
        if (picResponse.ok) {
          const picData = await picResponse.json();
          picture = picData.picture?.data?.url;
        }
      } catch (e) {
        console.error("Error fetching page picture:", e);
      }

      pagesAccessTokens.push({
        id: pageId,
        access_token: accessToken,
      });

      pagesMetadata.push({
        id: pageId,
        name: page.name,
        picture,
      });

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    // Store access tokens in Redis for 10 minutes
    await redis.set(pageRetrievalKey, JSON.stringify(pagesAccessTokens), {
      ex: 600,
    });

    return NextResponse.json(
      createSuccessResponse(
        { pagesMetadata, pageRetrievalKey },
        "Pages retrieved successfully"
      ),
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error in Facebook pages route:", error);
    return NextResponse.json(
      createErrorResponse(
        `Failed to get payload from Redis: ${error.message || String(error)}`
      ),
      { status: 500 }
    );
  }
}
