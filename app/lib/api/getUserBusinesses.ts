import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { Business } from '@/app/lib/types/business.types';

export async function getUserBusinesses(userId: string): Promise<Business[]> {
  try {
    const { data, error } = await PrivateSupabaseClient
      .from('business')
      .select('*')
      .eq('author_id', userId);

    if (error) {
      throw new Error(error.message);
    }

    return data ?? [];
  } catch (err: any) {
    throw new Error(`Failed to fetch user businesses: ${err.message || String(err)}`);
  }
}
