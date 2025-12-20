"use server"

import {  ApiResponse, ApiResponseType } from "@/app/lib/api/response";
import {
    AgentConfig
} from "@/app/lib/types/businessConfig.types";
import type { Tables } from "@/app/lib/database.types";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { api } from "@/app/lib/api";
import { getLogger }  from "@/app/core/logger";
import { ActionResult } from "@/app/lib/types/types";


const logger = getLogger("copilot-actions");

// TODO : Find another name for this type of files because it is not "use server"

export type Business = Tables<"business">;

export async function updateCopilotConfigToDB(
  copilotId: string,
  config: AgentConfig
): Promise<ApiResponseType<string>> {
  logger.info("Starting copilot config update", {
    copilotId,
    configKeys: Object.keys(config),
  });

  const cId = Number(copilotId);
  if (!Number.isFinite(cId) || cId <= 0) {
    const error = `Invalid copilotId: ${copilotId}`;
    logger.error(error, { copilotId, parsedId: cId });
    return ApiResponse.error(error);
  }

  try {
    const updateData = {
      prompt: config.prompt || null,
      name: config.copilotName || null,
      language_preference: config.languagePreference || null,
      use_emojis: config.useEmojis || null,
      use_markdown: config.useMarkdown ?? null,
      pivot_and_pitch_protocol: config.pivot_and_pitch_protocol || null,
    };

    logger.info("Attempting to update copilot config", {
      copilotId: cId,
      updateData: updateData,
    });

    const update_resp = await PrivateSupabaseClient.from("copilot_config")
      .update(updateData)
      .eq("id", cId);

    logger.info("Copilot config update response", {
      response: update_resp,
      hasError: !!update_resp.error,
    });

    if (update_resp.error) {
      const errorMsg =
        update_resp.error.message ||
        update_resp.error.details ||
        update_resp.error.hint ||
        "Unknown database error";
      logger.error("Failed to update copilot config", {
        error: update_resp.error,
        errorObject: JSON.stringify(update_resp.error),
        copilotId: cId,
        updateData: updateData,
      });
      return ApiResponse.error(`Copilot config update failed: ${errorMsg}`);
    }

    logger.info("Copilot config updated successfully", {
      copilotId: cId,
    });

    return ApiResponse.success("Copilot config updated successfully.");
  } catch (error: any) {
    logger.error("Failed to update copilot config", {
      error: error.message || error,
      errorStack: error.stack,
      copilotId: cId,
    });
    return ApiResponse.error(`Unexpected error: ${error.message || error}`);
  }
}


export const getCopilotConfig = async (copilotId: string): Promise<ActionResult> => {
  try {
    logger.info(`Fetching config for copilot ${copilotId}`);
    const response = await api.get<ApiResponseType<any[]>>(`/api/copilots/${copilotId}/config`);

    if (!response.data.success || !response.data.data) {
      logger.error(`Failed to fetch config for copilot ${copilotId}: ${response.data.error}`);
      return {
        success: false,
        message: "Failed to get copilot configuration"
      } as ActionResult;
    }

    const config = response.data.data;
    logger.info(`Successfully fetched config for copilot ${copilotId}` , config );
    return {
      success: true,
      message: "Successfully fetched copilot configuration",
      content: config
    };
  } catch (error: any) {
    logger.error(`Unexpected error while fetching config for copilot ${copilotId}: ${error.message || error}`);
    return {
      success: false,
      message: error.message || "Failed to get copilot configuration"
    };
  }
}


export const getAllCopilots = async (businessId: string): Promise<ApiResponseType<any[]>> => {
  try {
    const response = await api.get<ApiResponseType<any[]>>(`/api/business/${businessId}/copilots`);
    if (response.data.success && response.data.data) {
      return {
        success: true,
        data: response.data.data
      };
    }
    logger.error(`Failed to get copilots for business ${businessId}: ${response.data.error}`);
    return {
      success: false,
      error: response.data.error || "Failed to get copilots"
    };
  } catch (error: any) {
    logger.error(`Unexpected error in getAllCopilots: ${error.message || error}`);
    return {
      success: false,
      error: error.message || "Failed to get copilots"
    };
  }
}


export const deleteCopilot = async (copilotId: string): Promise<ApiResponseType<{ message: string }>> => {
  try {
    logger.info(`Deleting copilot ${copilotId}`);
    const response = await api.delete<ApiResponseType<{ message: string }>>(`/api/copilots/${copilotId}`);
    if (response.data.success && response.data.data) {
      logger.info(`Successfully deleted copilot ${copilotId}`);
      return {
        success: true,
        data: response.data.data
      };
    }
    logger.error(`Failed to delete copilot ${copilotId}: ${response.data.error}`);
    return {
      success: false,
      error: response.data.error || "Failed to delete copilot"
    };
  } catch (error: any) {
    logger.error(`Unexpected error while deleting copilot ${copilotId}: ${error.message || error}`);
    return {
      success: false,
      error: error.response?.data?.error || "Failed to delete copilot"
    };
  }
}

export const getCopilotAnalytics = async (copilotId: string): Promise<ApiResponseType<{ messages_number: number }>> => {
  try {
    logger.info(`Fetching analytics for copilot ${copilotId}`);
    const response = await api.get<ApiResponseType<{ messages_number: number }>>(`/api/copilots/${copilotId}/analytics`);
    if (response.data.success && response.data.data) {
      return {
        success: true,
        data: response.data.data
      };
    }
    logger.error(`Failed to get analytics for copilot ${copilotId}: ${response.data.error}`);
    return {
      success: false,
      error: response.data.error || "Failed to get analytics"
    };
  } catch (error: any) {
    logger.error(`Unexpected error while fetching analytics for copilot ${copilotId}: ${error.message || error}`);
    return {
      success: false,
      error: error.response?.data?.error || "Failed to get analytics"
    };
  }
}

