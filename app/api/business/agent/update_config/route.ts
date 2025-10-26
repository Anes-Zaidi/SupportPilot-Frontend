import { NextResponse } from "next/server";
import { createSuccessResponse, createErrorResponse } from "@/app/lib/api/response";
import {
  updateCopilotConfigToDB
} from "@/app/lib/business/updateAgentConfig";
import type { AgentConfig } from "@/app/lib/types/businessConfig.types";
import logger from "@/app/core/logger";

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const copilotId = body?.copilot_id;
    const config: AgentConfig = body?.config;

    if (!copilotId) {
      return NextResponse.json(createErrorResponse("copilot_id is required"), {
        status: 400,
      });
    }
    if (!config) {
      return NextResponse.json(createErrorResponse("config is required"), {
        status: 400,
      });
    }

    logger.info("Starting update process for copilot:", copilotId);

    // Update copilot config database
    const dbResult = await updateCopilotConfigToDB(copilotId, config);
    logger.info("Copilot config database update result:", dbResult);

    if (!dbResult.success) {
      logger.error("Copilot config database update failed:", dbResult.message);
      return NextResponse.json(
        createErrorResponse(`Copilot config database update failed: ${dbResult.message}`),
        { status: 500 }
      );
    }

    // Operation successful
    return NextResponse.json(
      createSuccessResponse("Copilot config updated successfully"),
      { status: 200 }
    );
  } catch (err: any) {
    logger.error("Unexpected error in update config route:", err);
    return NextResponse.json(createErrorResponse(err?.message || String(err)), {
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
    return NextResponse.json(createErrorResponse(err?.message || String(err)), {
      status: 500,
    });
  }
}
