import { NextResponse } from "next/server";
import { ApiResponse, ApiResponseType } from "@/app/lib/api/response";
import {updateBusinessAgentConfigToVector, updateBusinessDetailsToDB } from "@/app/lib/business/updateAgentConfig";
import type { AgentConfig } from "@/app/lib/types/businessConfig.types";

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const businessId = body?.business_id;
    const config: AgentConfig = body?.config;

    if (!businessId) {
      return NextResponse.json(ApiResponse.error("business_id is required"), { status: 400 });
    }
    if (!config) {
      return NextResponse.json(ApiResponse.error("config is required"), { status: 400 });
    }

    console.log('Starting update process for business:', businessId);

    // Update vector database
    const vectorResult = await updateBusinessAgentConfigToVector(businessId, config);
    console.log('Vector update result:', vectorResult);

    // Update database
    const dbResult = await updateBusinessDetailsToDB(businessId, config);
    console.log('Database update result:', dbResult);

    // Check if both operations were successful
    if (!vectorResult.success) {
      console.error('Vector update failed:', vectorResult.message);
      return NextResponse.json(ApiResponse.error(`Vector update failed: ${vectorResult.message}`), { status: 500 });
    }

    if (!dbResult.success) {
      console.error('Database update failed:', dbResult.message);
      return NextResponse.json(ApiResponse.error(`Database update failed: ${dbResult.message}`), { status: 500 });
    }

    // Both operations successful
    return NextResponse.json(
      ApiResponse.success("Business agent config updated successfully"),
      { status: 200 }
    );

  } catch (err: any) {
    console.error('Unexpected error in update config route:', err);
    return NextResponse.json(ApiResponse.error(err?.message || String(err)), { status: 500 });
  }
}


export async function GET(req: Request) {
  try {
    const body = await req.json();
    const businessId = body?.business_id;
  }
  catch (err: any) {
    console.error('Unexpected error in get config route:', err);
    return NextResponse.json(ApiResponse.error(err?.message || String(err)), { status: 500 });
  }
}


