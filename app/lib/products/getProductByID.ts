import { PrivateSupabaseClient } from '../api/privateSupabaseClient';
import { verifyBusinessOwnership } from '../business/verifyBusinessOwnership';

export async function getProductById(product_id: number, business_id: number, user_id: string) {
  try {
    await verifyBusinessOwnership(business_id, user_id);

    const { data, error } = await PrivateSupabaseClient
      .from('product')
      .select('*')
      .eq('id', product_id)
      .eq('business_id', business_id);

    if (error) {
      throw new Error(error.message);
    }

    if (!data || data.length === 0) {
      throw new Error('Product not found');
    }

    return data[0];
  } catch (error: any) {
    throw new Error(error.message || 'Error fetching product');
  }
}
