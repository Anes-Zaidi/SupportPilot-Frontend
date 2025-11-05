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
 * }
 */


export async function deleteFileVectors(workspaceId: number, fileName: string): Promise<ActionsResult> {
    if (!workspaceId || !fileName) {
      return {
        success : false,
        message : `Missing ${!workspaceId || ! fileName}`
      } as ActionsResult;
    }   
    const bId = Number(workspaceId);
    if (!Number.isFinite(bId) || bId <= 0) {
      return {
        success : false,
        message : `Unvalid workspaceId`
      } as ActionsResult;
    }
  try {
    logger.info('Deleting vectors from Upstash by metadata filter', { workspaceId, fileName });

    // Delete vectors directly by metadata filter - much more efficient!
    // Try with business_id as number first
    try {
      const deleteResult = await index.delete({
        filter: `business_id = ${workspaceId} AND type = "uploaded_file" AND file_name = "${fileName}"`
      });
      
      logger.info('Successfully deleted vectors from Upstash', { 
        workspaceId, 
        fileName,
        deleteResult
      });
      return {
        success : true,
        message : `File vectors deleted succesfully`
      } as ActionsResult;
    } catch (error) {
      logger.debug('Delete with number business_id failed, trying with string', {
        error: error instanceof Error ? error.message : String(error)
      });
    }

    // If that fails, try with business_id as string
    try {
      const deleteResult = await index.delete({
        filter: `business_id = "${workspaceId}" AND type = "uploaded_file" AND file_name = "${fileName}"`
      });
      
      logger.info('Successfully deleted vectors from Upstash (with string business_id)', { 
        workspaceId, 
        fileName,
        deleteResult
      });
      return {
        success : true,
        message : `File vectors deleted succesfully`
      } as ActionsResult;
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
      fileName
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
      const { data, error: fetchError } = await PrivateSupabaseClient
        .from('business_details')
        .select('uploaded_files')
        .eq('business_id', bId)
        .single();
  
      if (fetchError) {
        logger.error('Database error fetching file metadata for deletion', { 
          error: fetchError.message, 
          workspaceId: bId 
        });
        
      return {
        success : false,
        message : `Database error`
      } as ActionsResult;
      }
  
      const currentFiles: FileMetadata[] = data?.uploaded_files || [];
      const updatedFiles = currentFiles.filter(file => file.fileName !== fileName);
  
      // Update the database with the filtered list
      const { error: updateError } = await PrivateSupabaseClient
        .from('business_details')
        .update({ uploaded_files: updatedFiles })
        .eq('business_id', bId);
  
      if (updateError) {
        logger.error('Database error updating file metadata', { 
          error: updateError.message, 
          workspaceId: bId 
        });

        return {
          success : false,
          message : `Database error`
        } as ActionsResult;
      }
  
      logger.info('File metadata and vectors deleted successfully', { 
        workspaceId: bId, 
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
 * @returns 
 */
export async function fetchFilesMetadata(workspaceId : number ) : Promise<ActionsResult>{
   if (!workspaceId) {
        return{
          success : false,
          message : 'Business ID required'
        } as ActionsResult
      }
  
      const bId = Number(workspaceId);
      if (!Number.isFinite(bId) || bId <= 0) {
        return{
          success : false,
          message : 'Business ID required'
          
        } as ActionsResult
      }
  
      logger.info('Fetching file metadata', { workspaceId: bId });

    try {

      // Fetch file metadata from business_details table
      const { data, error } = await PrivateSupabaseClient
        .from('business_details')
        .select('uploaded_files')
        .eq('business_id', bId)
        .single();
  
      if (error) {
        if (error.code === 'PGRST116') { // Not found
          logger.info('No business details found', { workspaceId: bId });
          return{
          success : false,
          message : 'No data found'
        } as ActionsResult
        }
        
        logger.error('Database error fetching file metadata', { 
          error: error.message, 
          workspaceId: bId 
        });
        return{
          success : false,
          message : 'DB error'
        } as ActionsResult
      }
  
      const uploadedFiles: FileMetadata[] = data?.uploaded_files || [];
      
      logger.info('File metadata retrieved successfully', { 
        workspaceId: bId, 
        fileCount: uploadedFiles.length 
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
 * @returns 
 */
export async function uploadFiles(workspaceId: number  , files : File[]) : Promise<ActionsResult> {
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

    // Initialize the file processing service
    const fileProcessingService = new FileProcessingService();


    // Get the current knowldge base size limit of workspaceId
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
    
    const sizeLimit = sizes.knowledge_base_size_limit
    const actualSize = sizes.knowledge_base_size
    
    
    // Update the knowledge base size in DB
    
    const maxSizeMB =  parseInt(sizeLimit.knowledge_base_size_limit[0])
    const UsedSpaceSize = parseInt(actualSize.knowledge_base_size[0])
    
    
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    const totalSizeMB = totalSize / (1024 * 1024) + UsedSpaceSize;
    
    logger.info(`total size in MB :${totalSizeMB}, `)
    
    logger.info("Size limit fetched succesfully" , {
      maxSizeMB ,
      UsedSpaceSize
    })

    if (totalSizeMB > maxSizeMB) {
      logger.info(`total size in MB exceeded :${totalSizeMB} / ${maxSizeMB} `)
      return {
        success : false,
        message : "Max storage space exceded"
      } as ActionsResult
    }

    // Update the new file sizes 
    const {data : upldateResponse} = await PrivateSupabaseClient.from("workspace_usage").update({"knowledge_base_size" : totalSizeMB}).eq("workspace_id", workspaceId).select()


    if(!upldateResponse){
      logger.info(`Failed to update the knowledge base size for ${workspaceId}`)
      return{
        success : false,
        message : "Failed to update the knowledgebase size"
      }
    }
    
    // Process the uploaded files
    const result = await fileProcessingService.processUploadedFiles(String(workspaceId), validFiles);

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

    // Format success message with detailed information
    const resultData = result.data as any;
    const successMessage = resultData 
      ? `Successfully processed ${resultData.processedFiles?.length || 0} files (${(resultData.totalCharacters / 1000).toFixed(1)}K characters) and indexed ${resultData.totalChunks} chunks`
      : result.message;
z
    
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


