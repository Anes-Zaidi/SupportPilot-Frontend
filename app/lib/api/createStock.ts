import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';


export async function createStock(businessId: number) {
  const now = new Date().toISOString();

  const stockRow = {
    business_id: businessId,
    products_count: 0,
    created_at: now,
    updated_at: now,
    value: 0,
    value_currency: 'DZD',
    name: '',
    description: '',
  };

  const { data, error } = await PrivateSupabaseClient
    .from('stock')
    .insert([stockRow])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
