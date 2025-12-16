"use server"
import { config } from "@/app/core/config";
import { getLogger } from "@/app/core/logger";

const logger = getLogger('getMessage');


export async function getMessage(tempToken: string, userMessage: string, id: string, sender_id: string) : Promise<string | null>{
   const response = await fetch(config.MESSAGING_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key':  tempToken || ''
    },
    body: JSON.stringify({
      message: userMessage,
      copilot_id: id,
      sender_id: sender_id
    })
  });
  logger.info('Response from the AI service:', response);
  
  if (response.ok) {
    const data = await response.json();
    
    // Walah just for safety, sometimes i change stuff and forget it is connected to other things
    if (data?.data?.reply) {
      return data.data.reply;
    } else if (data?.response) {
      return data.response;
    } else if (data?.message) {
      return data.message;
    } else if (typeof data === 'string') {
      return data;
    }
  } 
  return null;
}

import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { Database } from "@/app/lib/database.types";

type CopilotConfig = Database["public"]["Tables"]["copilot_config"]["Row"];

export async function getCopilotConfig(copilotId: number) {
  const { data, error } = await PrivateSupabaseClient
    .from("copilot_config")
    .select("model, temperature, prompt")
    .eq("id", copilotId)
    .single();

  if (error) {
    logger.error("Error fetching copilot config:", error);
    throw new Error("Failed to fetch configuration");
  }

  return data;
}

export async function updateCopilotConfig(
  copilotId: number,
  updates: {
    model?: CopilotConfig["model"];
    temperature?: number;
    prompt?: string;
  }
) {
  const { error } = await PrivateSupabaseClient
    .from("copilot_config")
    .update(updates)
    .eq("id", copilotId);

  if (error) {
    logger.error("Error updating copilot config:", error);
    throw new Error("Failed to update configuration");
  }

  return { success: true };
}