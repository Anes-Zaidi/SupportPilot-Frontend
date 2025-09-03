import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ChannelType } from "@/app/lib/types/types";

export async function deleteInstagramChannel(
  businessId: number,
  accountId: string
): Promise<void> {
  const { error } = await PrivateSupabaseClient
    .from("channels")
    .delete()
    .eq("business_id", businessId)
    .eq("type", "Instagram" as ChannelType)
    .eq("external_id", accountId);

  if (error) {
    throw new Error(`Failed to delete Instagram channel: ${error.message}`);
  }
}
