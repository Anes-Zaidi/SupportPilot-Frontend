import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ChannelType } from "@/app/lib/types/types";

export interface WhatsAppAccountData {
  id: string;
  name: string;
  picture?: string;
  access_token: string;
}

export async function createWhatsAppChannel(
  whatsappAccount: WhatsAppAccountData,
  businessId: string,
  copilotId: string,
  userId: string,
  pageId?: string
): Promise<void> {
  // For WhatsApp messaging, we need to store:
  // - external_id: WhatsApp Business Account ID
  // - token: Facebook page access token (to authenticate with WhatsApp Business API)
  // - metadata: WhatsApp account details (for reference)
  
  if (!pageId) {
    throw new Error("Page ID is required for WhatsApp channel creation");
  }
  
  // Check existing channel with same external_id
  const { data: existing, error: existingError } = await PrivateSupabaseClient
    .from("channels")
    .select("external_id")
    .match({ 
      business_id: parseInt(businessId), 
      type: "WhatsApp" as ChannelType, 
      copilot_id: parseInt(copilotId) 
    });

  if (existingError) throw new Error(existingError.message);
  if (Array.isArray(existing) && existing.some((r) => r.external_id === whatsappAccount.id)) {
    throw new Error("WhatsApp channel already exists");
  }

  const expiresAt = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(); // ~60 days

  const { error } = await PrivateSupabaseClient
    .from("channels")
    .insert({
      business_id: parseInt(businessId),
      copilot_id: parseInt(copilotId),
      type: "WhatsApp" as ChannelType,
      external_id: whatsappAccount.id, // WhatsApp Business Account ID
      name: whatsappAccount.name,
      token: whatsappAccount.access_token, // Facebook page access token for WhatsApp Business API
      token_expires_at: expiresAt,
      status: "active",
      user_id: userId,
      metadata: {
        page_id: pageId,
        whatsapp_account_id: whatsappAccount.id,
        whatsapp_account_name: whatsappAccount.name,
        picture: whatsappAccount.picture,
        note: "WhatsApp messages are sent through the WhatsApp Business API using the Facebook page access token"
      }
    });

  if (error) {
    throw new Error(`Failed to create WhatsApp channel: ${error.message}`);
  }
}

