// import {Middleware , AuthMiddleware} from "@/services/MiddleWareService";
import { NextResponse , NextRequest } from "next/server";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { createSuccessResponse, createErrorResponse } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';
import { CheckAuth } from "@/app/lib/auth/api-auth";


const logger = getLogger("CopilotConfigAPI");

export async function GET (request: NextRequest , {params}: {params: { copilotId: string }} ) {

  const { copilotId } = params;

  if (!copilotId) {
    logger.error("Copilot ID is missing in the request parameters");
    return NextResponse.json(
      createErrorResponse("Copilot ID is required"),
      { status: 400 }
    );
  }

  logger.info(`Fetching config for copilot ID: ${copilotId}`);

  const { data: copilotConfig, error } = await PrivateSupabaseClient
    .from("copilot_config")
    .select("*")
    .eq("id", parseInt(copilotId))
    .single();

    if (error) {
        logger.error(`Error fetching copilot config for ID ${copilotId}: ${error.message}`);
        return NextResponse.json(
            createErrorResponse("Failed to fetch copilot configuration"),
            { status: 500 }
        );
    }

    logger.info(`Successfully fetched config for copilot ID: ${copilotId}` , { copilotConfig });


    return NextResponse.json(
        createSuccessResponse(copilotConfig, "Copilot configuration fetched successfully"),
        { status: 200 }
    );
}
