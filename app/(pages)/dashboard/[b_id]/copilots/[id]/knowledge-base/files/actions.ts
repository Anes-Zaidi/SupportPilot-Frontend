"use server"
import  {getLogger}  from "@/app/core";
import { Index } from "@upstash/vector";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { FileProcessingService } from "@/services/FileProcessingService";

const logger = getLogger("FileMetadataAPI");

// Initialize Upstash Vector index
const index = new Index({
  url: process.env.UPSTASH_VECTOR_REST_URL!,
  token: process.env.UPSTASH_VECTOR_REST_TOKEN!,
});

interface ActionsResult {
    success : boolean
    message ?: string
    content ?: any
} 

type FileMetadata = {
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadDate: string;
  textLength: number;
  chunks: number;
  status: 'processed' | 'failed';
};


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


export async function deleteFileVectors(workspaceId: number, copilotId: number, fileName: string): Promise<ActionsResult> {
    if (!workspaceId || !fileName) {
      return {
        success : false,
        message : `Missing ${!workspaceId || ! fileName}`
      } as ActionsResult;
    }   
    const wId = Number(workspaceId);
    const cId = Number(copilotId);
    if (!Number.isFinite(wId) || wId <= 0 || !Number.isFinite(cId) || cId <= 0) {
      return {
        success : false,
        message : `Unvalid workspaceId or copilotId`
      } as ActionsResult;
    }
  try {
    logger.info('Deleting vectors from Upstash by metadata filter', { workspaceId, fileName });

    // Delete vectors directly by metadata filter - much more efficient!
    // Try with business_id as number first
    try {
      const deleteResult = await index.delete({
        filter: `workspace_id = ${workspaceId} AND type = "uploaded_file" AND file_name = "${fileName} AND copilot_id = ${copilotId}"`
      });
      
      logger.info('Successfully deleted vectors from Upstash', { 
        workspaceId, 
        fileName,
        deleteResult
      });
    } catch (error) {
      logger.debug('Delete with number business_id failed, trying with string', {
        error: error instanceof Error ? error.message : String(error)
      });
    }

    // If that fails, try with business_id as string
    try {
      const deleteResult = await index.delete({
        filter: `workspace_id = "${workspaceId}" AND type = "uploaded_file" AND file_name = "${fileName}" AND copilot_id = "${copilotId}"`
      });

      logger.info('Successfully deleted vectors from Upstash (with string workspace_id)', {
        workspaceId,
        copilotId,
        fileName,
        deleteResult
      });
    } catch (error) {
      logger.warn('Both delete attempts failed', {
        workspaceId,
        fileName,
        error: error instanceof Error ? error.message : String(error)
      });
    }

    // If both attempts fail, log a warning but don't throw - metadata deletion can still proceed
    logger.warn('Could not delete vectors from Upstash, but continuing with metadata deletion', {
      workspaceId,
      fileName,
      copilotId
    });

  } catch (error) {
    logger.error('Unexpected error deleting vectors from Upstash', { 
      error: error instanceof Error ? error.message : String(error),
      workspaceId, 
      fileName 
    });

    return {
        success : false,
        message : `An unexpected error happened : ${error}`
    } as ActionsResult;
  }

  // Fetch current file metadata
  logger.info('Fetching current file metadata for deletion', { workspaceId: wId , copilotId: cId, fileName });
      const { data, error: fetchError } = await PrivateSupabaseClient
        .from('business_details')
        .select('uploaded_files')
        .eq('copilot_id', cId)
        .single();
  
      if (fetchError) {
        logger.info('Database error fetching file metadata for deletion', { 
          error: fetchError.message, 
          workspaceId: wId 
        });
        
      return {
        success : false,
        message : `Database error`
      } as ActionsResult;
      }
  
      const currentFiles: FileMetadata[] = data?.uploaded_files || [];
      const updatedFiles = currentFiles.filter(file => file.fileName !== fileName);

      logger.info('Filtered file metadata to remove deleted file', { 
        workspaceId: wId, 
        fileName,
        remainingFiles: updatedFiles.length 
      });
  
      // Update the database with the filtered list
      const { error: updateError } = await PrivateSupabaseClient
        .from('business_details')
        .update({ uploaded_files: updatedFiles })
        .eq('copilot_id', cId);
  
      if (updateError) {
        logger.error('Database error updating file metadata', { 
          error: updateError.message, 
          workspaceId: wId 
        });

        return {
          success : false,
          message : `Database error`
        } as ActionsResult;
      }
  
      logger.info('File metadata and vectors deleted successfully', { 
        workspaceId: wId, 
        fileName,
        remainingFiles: updatedFiles.length 
      });

    
    return {
        success : true,
        message : `Deleted file from vectorDB and main DB succesfully`
    } as ActionsResult;
  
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
export async function fetchFilesMetadata(copilotId : number ) : Promise<ActionsResult>{
   if (!copilotId) {
        return{
          success : false,
          message : 'Copilot ID required'
        } as ActionsResult
      }

      const cId = Number(copilotId);
      if (!Number.isFinite(cId) || cId <= 0) {
        return{
          success : false,
          message : 'Copilot ID required'
          
        } as ActionsResult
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
        } as ActionsResult
        }
        
        logger.error('Database error fetching file metadata', { 
          error: error.message, 
          workspaceId: cId 
        });
        return{
          success : false,
          message : 'DB error'
        } as ActionsResult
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
        } as ActionsResult
  
    } catch (error) {
      logger.error('Unexpected error fetching file metadata', { 
        error: error instanceof Error ? error.message : String(error) 
      });
      
      return{
          success : false,
          message : 'Internal server error'
      } as ActionsResult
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
export async function uploadFiles(workspaceId: number  , copilotId: number , files : File[]) : Promise<ActionsResult> {
  try {

    // Validate workspace ID
    if (!workspaceId) {
      return{
          success : false,
          message : 'WorkspaceId required'
      } as ActionsResult
    }

    // Validate files
    if (!files || files.length === 0) {
      return{
          success : false,
          message : 'There is no files to proccess'
      } as ActionsResult
    }

    // Filter out empty files
    const validFiles = files.filter(file => file.size > 0);
    
    if (validFiles.length === 0) {
      return{
          success : false,
          message : 'Uploaded files are empty'
      } as ActionsResult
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
      } as ActionsResult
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
    
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    const totalSizeMB = totalSize / (1024 * 1024) + usedSpaceSize;
    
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
      } as ActionsResult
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
      } as ActionsResult
    }
    
    logger.info("File upload process completed successfully", {
      workspaceId,
      processedFiles: validFiles.length,
      message: result.message,
      result: result.data,
    });

    // Update the new file sizes
    try{
      const {data , error} = await PrivateSupabaseClient.from("workspace_usage").update({"knowledge_base_size" : totalSizeMB}).eq("workspace_id", workspaceId).select()
      if(data && !error){
        logger.info("Knowledge base size updated in DB", { workspaceId, newSize: totalSizeMB });
      }

    } catch(error){ 
      logger.info("Failed to update the knowledge base size", { error: JSON.stringify(error) });
      return{
        success : false,
        message : "Failed to update the knowledgebase size"
      } as ActionsResult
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
      } as ActionsResult

  } catch (err: any) {
    logger.info("Unexpected error in file upload route:", err);
    
    return{
        success : false,
        message : 'Internal server error'
    } as ActionsResult
  }
}


