"use server"
import  {getLogger}  from "@/app/core";
import { Index } from "@upstash/vector";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { FileProcessingService } from "@/services/FileProcessingService";
import { FileMetadata } from "./page";
import { ActionResult } from "@/app/lib/types/types";

const logger = getLogger("FileMetadataAPI");

// Initialize Upstash Vector index
const index = new Index({
  url: process.env.UPSTASH_VECTOR_REST_URL!,
  token: process.env.UPSTASH_VECTOR_REST_TOKEN!,
});



function getFilesSize(files : any[]):number{
    // Check total size of all files combined
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    const totalSizeMB = totalSize / (1024 * 1024);

    return totalSizeMB;
}


/**
 * Delete the file vectors that are stored in the vector DB
 * @param workspaceId 
 * @param fileName 
 * @returns {
 * success : boolean,
 * message : str
 * content ?: any
 * }
 */
   
export async function deleteFileVectors(workspaceId: number, copilotId: number, fileId: string , files: FileMetadata[]): Promise<ActionResult> {
    if (!workspaceId || !fileId) {
      return {
        success : false,
        message : `Missing ${!workspaceId || ! fileId}`
      } as ActionResult;
    }   
    const wId = Number(workspaceId);
    const cId = Number(copilotId);
    if (!Number.isFinite(wId) || wId <= 0 || !Number.isFinite(cId) || cId <= 0) {
      return {
        success : false,
        message : `Unvalid workspaceId or copilotId`
      } as ActionResult;
    }
  try {
    logger.info('Deleting vectors from Upstash by metadata filter', { workspaceId, fileId });

    // Delete vectors directly by metadata filter - much more efficient!
    // Try with business_id as number first
    try {
      const deleteResult = await index.delete({
        filter: `workspace_id = ${workspaceId} AND type = "uploaded_file" AND file_id = "${fileId}" AND copilot_id = ${copilotId}`
      });
      
      logger.info('Successfully deleted vectors from Upstash', { 
        workspaceId, 
        fileId,
        deleteResult
      });

      if(!deleteResult){
        // If both attempts fail, log a warning but don't throw 
        logger.error('Could not delete vectors from Upstash', {
          workspaceId,
          fileId,
          copilotId,
          deleteResult
        });
        return {
          success : false,
          message : `Failed to delete vectors from Upstash`
        } as ActionResult;
    }
    } catch (error) {
      logger.debug('Delete with number business_id failed, trying with string', {
        error: error instanceof Error ? error.message : String(error)
      });
    }

    } catch (error) {
      logger.error('Unexpected error deleting vectors from Upstash', { 
        error: error instanceof Error ? error.message : String(error),
        workspaceId, 
        fileId 
      });

      return {
          success : false,
          message : `An unexpected error happened : ${error}`
      } as ActionResult;
    }

    /* Exclude the deleted file from the metadata list
      and update the database size accordingly
    */
   logger.info('Fetching current file metadata from database', { workspaceId: wId });

    // Filter out the deleted file from the metadata list
    const updatedFiles = files.filter(file => file.id !== fileId);
    
    const allFilesSize  =  getFilesSize(updatedFiles);

      logger.info('Filtered file metadata to remove deleted file', { 
        workspaceId: wId, 
        fileId,
        remainingFiles: updatedFiles.length 
      });
  
      // Update the copilot config with the filtered list
      logger.info('Updating file metadata in database', { workspaceId: wId });
      const { error: updateError } = await PrivateSupabaseClient
        .from('business_details')
        .update({ uploaded_files: updatedFiles })
        .eq('copilot_id', cId);

      // Update the knowledge base size in workspace_usage table
      logger.info('Updating knowledge base size in database', { workspaceId: wId , newSize : allFilesSize});
      const {error : sizeUpdateError} = await PrivateSupabaseClient
      .from("workspace_usage")
      .update({"knowledge_base_size" : allFilesSize})
      .eq("id", wId)
      .select()

      if (updateError || sizeUpdateError) {
        logger.error('Database error updating file metadata', { 
          error: updateError?.message ? updateError.message : sizeUpdateError?.message, 
          workspaceId: wId 
        });

        return {
          success : false,
          message : `Database error`
        } as ActionResult;
      }
      logger.info('Knowledge base size updated successfully', { 
        workspaceId: wId,
        newKnowledgeBaseSize: allFilesSize
      });
  
      logger.info('File metadata and vectors deleted successfully', { 
        workspaceId: wId, 
        fileId,
        remainingFiles: updatedFiles.length 
      });

    
    return {
        success : true,
        message : `Deleted file from vectorDB and main DB succesfully`
    } as ActionResult;
  
}

/**
 * Fetch files from db 
 * @param workspaceId 
 * @returns {
 * success : boolean,
 * message ?: str,
 * content ?: FileMetadata[]
 * }
 */
export async function fetchFilesMetadata(copilotId : number ) : Promise<ActionResult>{
   if (!copilotId) {
        return{
          success : false,
          message : 'Copilot ID required'
        } as ActionResult
      }

      const cId = Number(copilotId);
      if (!Number.isFinite(cId) || cId <= 0) {
        return{
          success : false,
          message : 'Copilot ID required'
          
        } as ActionResult
      }

      logger.info('Fetching file metadata', { workspaceId: cId });

    try {
      // Fetch file metadata from business_details table
      const { data, error } = await PrivateSupabaseClient
        .from('business_details')
        .select('uploaded_files')
        .eq('copilot_id', cId)
        .single();
  
      if (error) {
        if (error.code === 'PGRST116') { // Not found
          logger.info('No business details found', { coplilotId: cId });
          return{
          success : false,
          message : 'No data found'
        } as ActionResult
        }
        
        logger.error('Database error fetching file metadata', { 
          error: error.message, 
          workspaceId: cId 
        });
        return{
          success : false,
          message : 'DB error'
        } as ActionResult
      }
  
      const uploadedFiles: FileMetadata[] = data?.uploaded_files || [];
      
      logger.info('File metadata retrieved successfully', { 
        copilotId: cId, 
        fileCount: uploadedFiles.length,
        fileNames : uploadedFiles.map(f => f.fileName)
      });
  
      return{
          success : true,
          message : 'Success',
          content : uploadedFiles
        } as ActionResult
  
    } catch (error) {
      logger.error('Unexpected error fetching file metadata', { 
        error: error instanceof Error ? error.message : String(error) 
      });
      
      return{
          success : false,
          message : 'Internal server error'
      } as ActionResult
    }
}


/**
 * Uploads files to vector db, and the file metadata to the main db 
 * @param workspaceId  
 * @param files
 * @returns {
 * success : boolean,
 * message ?: str
 * }
 */
export async function uploadFiles(workspaceId: number  , copilotId: number , files : File[]) : Promise<ActionResult> {
  try {

    // Validate workspace ID
    if (!workspaceId) {
      return{
          success : false,
          message : 'WorkspaceId required'
      } as ActionResult
    }

    // Validate files
    if (!files || files.length === 0) {
      return{
          success : false,
          message : 'There is no files to proccess'
      } as ActionResult
    }

    // Filter out empty files
    const validFiles = files.filter(file => file.size > 0);
    
    if (validFiles.length === 0) {
      logger.info("No valid files to upload (all files are empty)", { workspaceId , validFiles });
      return{
          success : false,
          message : 'Uploaded files are empty'
      } as ActionResult
    }

    logger.info("Starting file upload process", {
      workspaceId,
      fileCount: validFiles.length,
      fileNames: validFiles.map(f => f.name),
      fileSizes: validFiles.map(f => f.size),
    });

    let fileProcessingService: FileProcessingService;

    try{
      // Initialize the file processing service
      fileProcessingService = new FileProcessingService();

    }catch(error){
      logger.info("Failed to initialize the file processing service", {
        workspaceId,
        error: error instanceof Error ? error.message : String(error)
      });

      return {
        success : false,
        message : 'Failed to initialize the file processing service'
      } as ActionResult
    }

    logger.info("File processing service initialized Successfully", { workspaceId });


    // Get the current knowldge base size limit of workspaceId
    logger.info("Fetching knowledge base size limit", { workspaceId });
    const {data : sizes , error} = await PrivateSupabaseClient.from("workspace_usage").select("knowledge_base_size_limit , knowledge_base_size").eq("id", workspaceId).single()
    
    if(!sizes || error) {
      logger.info(
        `Failed to fetch the size limit for workspace_id :${workspaceId},
        error : ${JSON.stringify(error)}`
      )
      
      return {
        success : false,
        message : `Failed to fetch the size limit for workspace_id :${workspaceId},
        error : ${JSON.stringify(error)}`
      }  
    }
    
    // Update the knowledge base size in DB
    const maxSizeMB =  parseInt(sizes.knowledge_base_size_limit)
    const usedSpaceSize = parseInt(sizes.knowledge_base_size)

    logger.info("Knowledge base size limit fetched successfully", { 
      workspaceId,
      maxSizeMB,
      usedSpaceSize
    });

    const totalSizeMB = getFilesSize(files) + usedSpaceSize;

    logger.info(`total size in MB :${totalSizeMB}, `)
    
    logger.info("Size limit fetched succesfully" , {
      maxSizeMB ,
      usedSpaceSize
    })

    if (totalSizeMB > maxSizeMB) {
      logger.info(`total size in MB exceeded :${totalSizeMB} / ${maxSizeMB} `)
      return {
        success : false,
        message : "Max storage space exceded"
      } as ActionResult
    }

    
    // Process the uploaded files
    const result = await fileProcessingService.processUploadedFiles(String(workspaceId), String(copilotId), validFiles);
    
    if (!result.success) {
      const errorMessage = result.message || 'Unknown error occurred during file processing';
      
      logger.info("File processing failed", { 
        workspaceId, 
        error: errorMessage 
      });
      
      return{
        success : false,
        message : errorMessage
      } as ActionResult
    }
    
    logger.info("File upload process completed successfully", {
      workspaceId,
      processedFiles: validFiles.length,
      message: result.message,
      result: result.data,
    });

    // Update the new file sizes
    try{
      const {data , error} = await PrivateSupabaseClient.from("workspace_usage").update({"knowledge_base_size" : totalSizeMB}).eq("id", workspaceId).select()
      if(data && !error){
        logger.info("Knowledge base size updated in DB", { workspaceId, newSize: totalSizeMB });
      }

    } catch(error){ 
      logger.info("Failed to update the knowledge base size", { error: JSON.stringify(error) });
      return{
        success : false,
        message : "Failed to update the knowledgebase size"
      } as ActionResult
    }

    logger.info("Knowledge base size updated successfully", { 
      workspaceId,
      newKnowledgeBaseSize: totalSizeMB
    });

    // Format success message with detailed information
    const resultData = result.data as any;
    const successMessage = resultData 
      ? `Successfully processed ${resultData.processedFiles?.length || 0} files (${(resultData.totalCharacters / 1000).toFixed(1)}K characters) and indexed ${resultData.totalChunks} chunks`
      : result.message;
    
      return{
          success : true,
          message : successMessage
      } as ActionResult

  } catch (err: any) {
    logger.info("Unexpected error in file upload route:", err);
    
    return{
        success : false,
        message : 'Internal server error'
    } as ActionResult
  }
}


