import { NextResponse } from "next/server";
import { ApiResponse, ApiResponseType } from "@/app/lib/api/response";
import {
updateBusinessConfigToVector,
updateBusinessDetailsToDB
} from "@/app/lib/business/updateAgentConfig";
import type { KnowledgeBaseConfig } from "@/app/lib/types/businessConfig.types";
import logger from "@/app/core/logger";

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const businessId = body?.business_id;
    const config: KnowledgeBaseConfig = body?.config;

    if (!businessId) {
      return NextResponse.json(ApiResponse.error("business_id is required"), {
        status: 400,
      });
    }
    if (!config) {
      return NextResponse.json(ApiResponse.error("config is required"), {
        status: 400,
      });
    }

    logger.info("Starting update process for business:", businessId);

    const vectorResult = await updateBusinessConfigToVector(businessId, config);
    logger.info("Business config database update result:", vectorResult);
    if (!vectorResult.success) {
      logger.error("Business config database update failed:", vectorResult.message);
      return NextResponse.json(
        ApiResponse.error(`Business config database update failed: ${vectorResult.message}`),
        { status: 500 }
      );
    }

    // Update copilot config database
    const dbResult = await updateBusinessDetailsToDB(businessId, config);
    logger.info("Business details database update result:", dbResult);

    if (!dbResult.success) {
      logger.error("Business details database update failed:", dbResult.message);
      return NextResponse.json(
        ApiResponse.error(`Business details database update failed: ${dbResult.message}`),
        { status: 500 }
      );
    }

    // Operation successful
    return NextResponse.json(
      ApiResponse.success("Copilot config updated successfully"),
      { status: 200 }
    );
  } catch (err: any) {
    logger.error("Unexpected error in update config route:", err);
    return NextResponse.json(ApiResponse.error(err?.message || String(err)), {
      status: 500,
    });
  }
}

export async function GET(req: Request) {
  try {
    const body = await req.json();
    const businessId = body?.business_id;
  } catch (err: any) {
    logger.error("Unexpected error in get config route:", err);
    return NextResponse.json(ApiResponse.error(err?.message || String(err)), {
      status: 500,
    });
  }
}
