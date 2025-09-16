import { NextResponse } from "next/server";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { getUser } from "@/app/lib/api/getUser";
import { createBusiness } from "@/app/lib/api/createBusiness";
import { createStock } from "@/app/lib/api/createStock";
import { CreateBusinessRequest } from "@/app/lib/types/business.types";
import { ApiResult } from "@/app/lib/api/response";

export async function POST(req: Request) {
  try {
    const body: CreateBusinessRequest = await req.json();

    // Validate body
    if (!body?.user_id || !body?.name) {
      return NextResponse.json(
        ApiResult.error("user_id and name are required"),
        { status: 400 }
      );
    }

    // Fetch user
    const user = await getUser(body.user_id);
    if (!user) {
      return NextResponse.json(ApiResult.error("User not found"), {
        status: 404,
      });
    }

    // Check existing businesses for this author
    const { data: existingBusinesses, error: findError } =
      await PrivateSupabaseClient.from("business")
        .select("*")
        .eq("author_id", body.user_id);

    if (findError) {
      throw new Error(findError.message);
    }

    if (existingBusinesses && existingBusinesses.length > 0) {
      return NextResponse.json(
        ApiResult.error("You can only have one business"),
        { status: 400 }
      );
    }

    // Create the business
    const business = await createBusiness(body.user_id, body.name);

    // If our createBusiness returns null/undefined on failure:
    if (!business || !business.id) {
      throw new Error("Failed to create business");
    }

    // Create stock for the new business
    await createStock(business.id);

    return NextResponse.json(
      ApiResult.success("Business created successfully"),
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(ApiResult.error(err.message || String(err)), {
      status: 500,
    });
  }
}
