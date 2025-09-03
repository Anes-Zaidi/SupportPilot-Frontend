import { PublicSupabaseClient} from "../supabase"

export const getUserChannels = async (business_id: number, type: string) => {
  const { data, error } = await PublicSupabaseClient
    .from("channels")
    .select("*")
    .eq("business_id", business_id)
    .eq("type", type);


  return {
    data,
    error,
  };
};