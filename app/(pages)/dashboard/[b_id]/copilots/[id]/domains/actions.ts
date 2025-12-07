"use server"
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { getLogger } from "@/app/core";

const logger = getLogger("DomainsAPI")

export async function  fetchDomain(id : number) : Promise<string | null>{
    try {
        if(!id){
            logger.error("No ID was provided")
            return null
        }
        logger.info("fetching domain")
        const { data, error } = await PrivateSupabaseClient
          .from('business_details')
          .select('domain')
          .eq('copilot_id', id)
          .single();
        
        if(error || !data){
          logger.error("An error ocupred when fetching domains" , {error})
        }

        return data!.domain
    } catch (error) {
      logger.error('Error fetching domain:', error);
      return null
  }
}