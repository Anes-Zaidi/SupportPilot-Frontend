import { PrivateSupabaseClient } from "../api/privateSupabaseClient";


export async function getBusinessById(business_id: number) {
  try {
    const { data, error } = await PrivateSupabaseClient
      .from('business')
      .select('*')
      .eq('id', business_id)
      .maybeSingle();

    if (error) {
      throw new Error(error.message);
    }

    return data ?? null;
  } catch (err: any) {
    throw new Error(`Failed to fetch business: ${err.message} `);
  }
}
