import { getBusinessById } from './getBusiness';

export async function verifyBusinessOwnership(business_id: number, user_id: string) {
  try {
    const business = await getBusinessById(business_id);

    if (!business) {
      throw new Error(`Business not found ${business_id} ${user_id}`);
    }

    if (business.author_id !== user_id) {
      throw new Error("You don't have permission to modify this business");
    }


    return business;
  } catch (error: any) {
    throw new Error(`Error verifying business ownership: ${error.message || String(error)}`);
  }
}
