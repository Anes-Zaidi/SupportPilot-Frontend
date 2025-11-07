import {  ApiResponseType } from "@/app/lib/api/response";
import {
    AgentConfig
} from "@/app/lib/types/businessConfig.types";
import type { Tables } from "@/app/lib/database.types";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { api } from "@/app/lib/api";
import { getLogger }  from "@/app/core/logger";
import { ActionResult } from "@/app/lib/types/types";


const logger = getLogger("copilot-actions");

// TODO : Find another name for this type of files because it is not "use server"

export type Business = Tables<"business">;

export const saveCopilotConfig = async (copilotId: string, config: AgentConfig ): Promise<ActionResult> => {
  try {
    logger.info(`Saving config for copilot ${copilotId}`);
    const response = await api.put<ApiResponseType<Business>>(`/api/business/agent/update_config`, {
      copilot_id: copilotId,
      config: config
    });
    if (response.data.success && response.data.data) {
        logger.info(`Successfully saved config for copilot ${copilotId}`);
      return {
        success: true,
        content: response.data.data
      };
    }
    logger.error(`Failed to save config for copilot ${copilotId}: ${response.data.error}`); 
    return {
      success: false,
      message: response.data.error || "Failed to save copilot configuration"
    };
  } catch (error: any) {
    logger.error(`Unexpected error while saving config for copilot ${copilotId}: ${error.message || error}`);
    return {
      success: false,
      message: error.response?.data?.error || "Failed to save copilot configuration"
    };
  }
}


export const getCopilotConfig = async (copilotId: string): Promise<ActionResult> => {
  try {
    logger.info(`Fetching config for copilot ${copilotId}`);
    const { data: agentConfig, error: configError } = await PublicSupabaseClient
      .from("copilot_config")
      .select("*")
      .eq("id", parseInt(copilotId))
      .single();

    if (configError || !agentConfig) {
      logger.error(`Failed to fetch config for copilot ${copilotId}: ${configError}`);
      return {
        success: false,
        message: "Failed to get copilot configuration"
      } as ActionResult;
    }
    logger.info(`Successfully fetched config for copilot ${copilotId}`);
    return {
      success: false,
      message: "Failed to get copilot configuration",
      content: agentConfig.data[0] as AgentConfig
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

