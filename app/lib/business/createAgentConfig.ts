import { createErrorResponse, createSuccessResponse, ApiResponseType } from "@/app/lib/api/response";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { getLogger } from "@/app/core";
import type { AgentConfig } from "@/app/lib/types/businessConfig.types";

export async function createCopilotConfigToDB(
  businessId: string,
  config: AgentConfig
): Promise<ApiResponseType<string>> {
  const logger = getLogger("createCopilotConfigToDB");
  logger.info("Starting copilot config creation", {
    businessId,
    configKeys: Object.keys(config),
  });

  const bId = Number(businessId);
  if (!Number.isFinite(bId) || bId <= 0) {
    const error = `Invalid businessId: ${businessId}`;
    logger.error(error, { businessId, parsedId: bId });
    return createErrorResponse(error);
  }

  try { 
    // Check user's usage limits
    const { data: userUsage, error: usageError } = await PrivateSupabaseClient
      .from("workspace_usage")
      .select("copilots_number, copilots_limit")
      .eq("id", bId)
      .single();

    if (usageError) {
      logger.error("Failed to fetch user usage", { error: usageError });
      return createErrorResponse(`Failed to fetch user usage: ${usageError.message}`);
    }

    // Check if user has reached their copilot limit
    if (userUsage.copilots_number >= userUsage.copilots_limit) {
      logger.warn("User has reached copilot limit", { 
        workspaceId: bId, 
        currentCopilots: userUsage.copilots_number, 
        limit: userUsage.copilots_limit   
      });
      return createErrorResponse(`You have reached your copilot limit (${userUsage.copilots_limit}). Please upgrade your plan to create more copilots.`);
    }


    const newCopilotConfig = {
      business_id: bId,
      personalities: config.personality || [],
      rules: config.rules || [],
      name: config.copilotName || null,
      task_description: config.taskDescription || null,
      language_preference: config.languagePreference || null,
      use_emojis: config.useEmojis ?? true,
      is_active: config.isActive ?? true,
    };

    logger.info("Attempting to create copilot config", {
      businessId: bId,
      config: newCopilotConfig,
    });

    const insert_resp = await PrivateSupabaseClient.from("copilot_config")
      .insert(newCopilotConfig)
      .select("id")
      .single();

    logger.info("Copilot config creation response", {
      response: insert_resp,
      hasError: !!insert_resp.error,
    });

    if (insert_resp.error) {
      const errorMsg =
        insert_resp.error.message ||
        insert_resp.error.details ||
        insert_resp.error.hint ||
        "Unknown database error";
      logger.error("Failed to create copilot config", {
        error: insert_resp.error,
        errorObject: JSON.stringify(insert_resp.error),
        businessId: bId,
        config: newCopilotConfig,
      });
      return createErrorResponse(`Copilot config creation failed: ${errorMsg}`);
    }

    logger.info("Copilot config created successfully", {
      businessId: bId,
      copilotId: insert_resp.data?.id,
    });

    // Update user's copilot count
    const { error: updateUsageError } = await PrivateSupabaseClient
      .from("workspace_usage")
      .update({ 
        copilots_number: userUsage.copilots_number + 1 
      })
      .eq("id", bId);

    if (updateUsageError) {
      logger.warn("Failed to update user copilot count", { 
        error: updateUsageError, 
        workspaceId: bId,
        copilotId: insert_resp.data?.id
      });
      // Don't fail the entire operation, just log the warning
      // The copilot was created successfully, but the usage count wasn't updated
    } else {
      logger.info("User copilot count updated successfully", {
        workspaceId: bId,
        newCopilotCount: userUsage.copilots_number + 1
      });
    }

    return createSuccessResponse("Copilot created successfully.");
  } catch (error: any) {
    logger.error("Failed to create copilot config", {
      error: error.message || error,
      errorStack: error.stack,
      businessId: bId,
    });
    return createErrorResponse(`Unexpected error: ${error.message || error}`);
  }
}
