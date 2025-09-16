import { NextResponse } from "next/server";
import { getUserBusinesses } from "@/app/lib/api/getUserBusinesses";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ user_id?: string }> }
) {
  try {
    const { user_id } = await params;

    if (!user_id) {
      return NextResponse.json(
        createErrorResponse("userId parameter is required"),
        { status: 400 }
      );
    }

    const businesses = await getUserBusinesses(user_id);

    return NextResponse.json(
      createSuccessResponse({ businesses }),
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(createErrorResponse(err.message || String(err)), {
      status: 500,
    });
  }
}
