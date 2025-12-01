"use server" 
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient"
import { ActionResult, EmbeddedDocumentMetadata, EmbeddedDocumentType } from "@/app/lib/types/types"
import { getLogger } from "@/app/core"
import {FAQType } from "@/app/lib/deafualt_values";
import { BusinessDetailsTypes } from "./localTypes";
import { TablesUpdate } from "@/app/lib/database.types";
import { embeddingService } from "@/services";

const logger = getLogger("KnowledgeBase API")

/**
 * Save Text to the copilot knowledgeBase 
 * @param faqs FAQType[]  check @/app/lib/deafualt_values
 * @param copilotId number
*/
export async function  saveFAQsToKnowledgebase(faqs : FAQType[] , copilotId : number ) : Promise<ActionResult>{
    try {
        if(!copilotId || !faqs){
            return {
                success : false,
                message : `${!copilotId ? 'Copilot id' : "FAQs"} is required `
            } as ActionResult
        }

        const result = await PrivateSupabaseClient
        .from("business_details")
        .update({"faq" : faqs})
        .eq("copilot_id" , Number(copilotId))
        .single()

        if(result.error){
            return {
                success : false , 
                message : 'An error happened when saving FAQs to knowledge base'
            }
        }

        return {
            success : true,
            message : "FAQs saved successfuly!"
        } as ActionResult

    }catch(error){
        logger.error("Error saving Text to Knowledgebase" , {copilotId , error})
        return {
            success : false ,
            message : "Internal Server error"
        } as ActionResult
    }


} 


export const getCopilotFAQS = async (copilotId: number): Promise<ActionResult> => {
  try {

    if(!copilotId){
      return {
        success : false,
        message : "Copilot id required"
      } as ActionResult
    }
    // Get business details from database
    const { data: businessDetails, error: businessError } = await PrivateSupabaseClient
      .from("business_details")
      .select("faq")
      .eq("copilot_id", copilotId)
      .single();

    if (businessError || businessDetails.faq == null) {
      logger.error('Failed to fetch business details:', businessError);
      return {
        success: false,
        message: "Failed to get business details"
      } as ActionResult;
    }
    logger.info("Succesfully fetched Copilot FAQs", {copilotId ,  businessDetails : businessDetails} )
    return {
      success: true,
      message: "Fetched FAQs succusfully",
      content : businessDetails.faq
    } as ActionResult;
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "Failed to get Copilot FAQs"
    } as ActionResult;
  }
}



/**
 * Save business details to the copilot knowledgeBase 
 * @param details BusinessDetailsTypes  check ./localTypes
 * @param copilotId number
*/
export async function  saveBusinessDetailsToKnowledgebase(details : BusinessDetailsTypes , copilotId : number , workspaceId : number ) : Promise<ActionResult>{
    try {
        if(!copilotId || !details){
            return {
                success : false,
                message : `${!copilotId ? 'Copilot id' : "Details"} is required `
            } as ActionResult
        }

        // Map policies to database format
        const policies = details.policies ? {
          privacyPolicy : details.policies.privacy,
          shippingPolicy : details.policies.shipping,
          termsConditions : details.policies.termsAndConditions,
          returnRefundPolicy : details.policies.return,
        } : null;

        // Map address to JSON string if provided
        const address = details.address ? JSON.stringify(details.address) : null;

        // Prepare update data matching database schema
        const updatedData: TablesUpdate<"business_details"> = {
          name: details.name,
          identity: details.identity,
          phone_number: details.phone,
          email: details.email,
          work_hours: details.workHours as any,
          ...(policies && { policies: policies as any }),
          ...(address && { address }),
        };
        logger.info("Storing business details in db for",{copilotId})
        const result = await PrivateSupabaseClient
        .from("business_details")
        .update(updatedData)
        .eq("copilot_id" , Number(copilotId))
        .select()
        .single()

        if(result.error){
            logger.error("Error saving business details", result.error, { copilotId });
            return {
                success : false , 
                  message : 'An error happened when saving business details to knowledge base'
            } as ActionResult
        } 

        if(policies){
          Object.values(policies).forEach(
            (text) => {
              if(text) {
                const metadata : EmbeddedDocumentMetadata = {
                  type : "policies" as EmbeddedDocumentType,
                  copilot_id : copilotId,
                  workspace_id : workspaceId
                }
                 embeddingService.storeBusinessData(copilotId , text, metadata)
              }
            }
          )
        }

        logger.info("Business details saved successfully", { copilotId });
        return {  
            success : true,
            message : "Business details saved successfully!"
        } as ActionResult

    }catch(error){
        logger.error("Error saving business details to Knowledgebase" , {copilotId , error})
        return {
            success : false ,
            message : "Internal Server error"
        } as ActionResult
    }


} 


export const getCopilotBusinessDetails = async (copilotId: number): Promise<ActionResult> => {
  try {

    if(!copilotId){
      return {
        success : false,
        message : "Copilot id required"
      } as ActionResult
    }
    // Get business details from database (excluding FAQ)
    const { data: businessDetails, error: businessError } = await PrivateSupabaseClient
      .from("business_details")
      .select("id, business_id, copilot_id, name, identity, phone_number, email, work_hours, policies, address, domain, website, uploaded_files")
      .eq("copilot_id", copilotId)
      .single();

    if (businessError) {
      logger.error('Failed to fetch business details:', businessError);
      return {
        success: false,
        message: "Failed to get business details"
      } as ActionResult;
    }

    if (!businessDetails) {
      logger.warn('Business details not found', { copilotId });
      return {
        success: false,
        message: "Business details not found"
      } as ActionResult;
    }

    logger.info("Successfully fetched Copilot business details", { copilotId });
    return {
      success: true,
      message: "Fetched business details successfully",
      content : businessDetails
    } as ActionResult;
  } catch (error: any) {
    logger.error("Error fetching business details", error, { copilotId });
    return {
      success: false,
      message: error.message || "Failed to get Copilot business details"
    } as ActionResult;
  }
}