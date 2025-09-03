import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';

export async function getUser(userId: string) {
  const { data, error } = await PrivateSupabaseClient
    .from('profile')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ?? null;
}
