import { NextResponse } from "next/server";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import {
  semanticSearchProducts,
  hydrateMatchesWithProducts,
  getFullProductContentFromMatch,
  VectorSearchMatch,
} from "@/app/lib/api/embedd";

// Example test route:
// /api/test?business_id=22&q=iphone&topK=20&hydrate=true&user_id=USERID&includeFullText=true&maxFullText=3
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const sp = url.searchParams;

    const businessId = Number(
      sp.get("business_id") ?? sp.get("businessId") ?? ""
    );
    const q = sp.get("q") || sp.get("query");
    const topK = Math.min(Math.max(Number(sp.get("topK") || 20), 1), 50);
    const hydrate = (sp.get("hydrate") || "false").toLowerCase() === "true";
    const includeFullText =
      (sp.get("includeFullText") || "false").toLowerCase() === "true";
    const maxFullText = Math.min(
      Math.max(Number(sp.get("maxFullText") || 3), 0),
      10
    );
    const user_id = sp.get("user_id") || "";

    if (!Number.isFinite(businessId) || !q) {
      return NextResponse.json(
        createErrorResponse("Missing or invalid 'business_id' or 'q'"),
        { status: 400 }
      );
    }

    const matches = await semanticSearchProducts(businessId, q, topK);

    let hydrated: Array<{ product: any; match: VectorSearchMatch }> | undefined;
    if (hydrate && user_id) {
      hydrated = await hydrateMatchesWithProducts(matches, user_id);
    }

    let fullTexts:
      | Array<{ index: number; product_id?: number; content: string | null }>
      | undefined;
    if (includeFullText) {
      const limit = Math.min(maxFullText, matches.length);
      const tasks = matches.slice(0, limit).map(async (m, idx) => {
        const content = await getFullProductContentFromMatch(m);
        return {
          index: idx,
          product_id: Number(m?.metadata?.product_id) || undefined,
          content,
        };
      });
      fullTexts = await Promise.all(tasks);
    }

    return NextResponse.json(
      createSuccessResponse({
        query: q,
        business_id: businessId,
        topK,
        count: matches.length,
        matches,
        hydrated,
        fullTexts,
      }),
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      createErrorResponse(error?.message || String(error), "Test search failed"),
      { status: 500 }
    );
  }
}
