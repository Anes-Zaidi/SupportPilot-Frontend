import { NextResponse } from "next/server";
import { createSuccessResponse, createErrorResponse } from "@/app/lib/api/response";
import { createCopilotConfigToDB } from "../../../../lib/business/createAgentConfig";
import type { AgentConfig } from "@/app/lib/types/businessConfig.types";
import { getLogger } from "@/app/core";

export async function POST(req: Request) {
  const logger = getLogger("createAgent");
  
  try {
    const body = await req.json();
    const businessId = body?.business_id;
    const config: AgentConfig = body?.config;

    if (!businessId) {
      logger.error("Missing business_id in request body");
      return NextResponse.json(createErrorResponse("business_id is required"), {
        status: 400,
      });
    }
    
    if (!config) {
      logger.error("Missing config in request body");
      return NextResponse.json(createErrorResponse("config is required"), {
        status: 400,
      });
    }

    logger.info("Starting copilot creation process", { businessId, configKeys: Object.keys(config) });

    // Create copilot config in database
    const dbResult = await createCopilotConfigToDB(businessId, config);
    logger.info("Copilot config creation result", { success: dbResult.success });

    if (!dbResult.success) {
      logger.error("Copilot config creation failed", { error: dbResult.error });
      return NextResponse.json(
        createErrorResponse(`Copilot creation failed: ${dbResult.error}`),
        { status: 500 }
      );
    }

    // Operation successful
    logger.info("Copilot created successfully", { businessId });
    return NextResponse.json(
      createSuccessResponse("Copilot created successfully"),
      { status: 201 }
    );
  } catch (err: any) {
    logger.error("Unexpected error in create agent route", err);
    return NextResponse.json(createErrorResponse(err?.message || String(err)), {
      status: 500,
    });
  }
}
