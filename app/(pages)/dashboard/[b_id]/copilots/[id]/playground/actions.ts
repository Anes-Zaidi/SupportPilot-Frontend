"use server"
import { config } from "@/app/core/config";
import { getLogger } from "@/app/core/logger";

const logger = getLogger('getMessage');


export async function getMessage(tempToken: string, userMessage: string, id: string) : Promise<string | null>{
   const response = await fetch(config.MESSAGING_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key':  tempToken || ''
    },
    body: JSON.stringify({
      message: userMessage,
      copilot_id: id,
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