
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import { getUser } from '@/app/lib/api/getUser';
import { Business } from '@/app/lib/types/business.types';

export async function createBusiness(userId: string, name: string) {
  // verify user exists
  const user = await getUser(userId);
  if (!user) {
    throw new Error('User not found');
  }

  // const GOOGLE_CRED_PATH = process.env.GOOGLE_CRED_PATH;
  // if (!GOOGLE_CRED_PATH) {
  //   throw new Error('GOOGLE_CRED_PATH is not set');
  // }

  // If you need to create a Google Sheet, do it here using GOOGLE_CRED_PATH
  // const client = getGspreadClient(GOOGLE_CRED_PATH);
  // const spreadsheet = create_spreadsheet_for_business(client, name);

  const businessData = {
    name,
    author_id: userId,
    avatar: null,
    google_sheet_id: '',
    google_sheet_url: '',
  };

  const { data, error } = await PrivateSupabaseClient
    .from('business')
    .insert([businessData])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data returned from database');
  }

  return data;
}
