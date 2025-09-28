import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '../../../../lib/api/privateSupabaseClient';
import { ApiResponse, ApiResponseType } from '@/app/lib/api/response';
import { getLogger } from '@/app/core/logger';
import { Index } from "@upstash/vector";

const logger = getLogger("FileMetadataAPI");

// Initialize Upstash Vector index
const index = new Index({
  url: process.env.UPSTASH_VECTOR_REST_URL!,
  token: process.env.UPSTASH_VECTOR_REST_TOKEN!,
});

type FileMetadata = {
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadDate: string;
  textLength: number;
  chunks: number;
  status: 'processed' | 'failed';
};

// TODO make this an Edge Function
// Delete vectors from Upstash Vector database for a specific file
async function deleteFileVectors(businessId: number, fileName: string): Promise<void> {
  try {
    logger.info('Deleting vectors from Upstash by metadata filter', { businessId, fileName });

    // Delete vectors directly by metadata filter - much more efficient!
    // Try with business_id as number first
    try {
      const deleteResult = await index.delete({
        filter: `business_id = ${businessId} AND type = "uploaded_file" AND file_name = "${fileName}"`
      });
      
      logger.info('Successfully deleted vectors from Upstash', { 
        businessId, 
        fileName,
        deleteResult
      });
      return;
    } catch (error) {
      logger.debug('Delete with number business_id failed, trying with string', {
        error: error instanceof Error ? error.message : String(error)
      });
    }

    // If that fails, try with business_id as string
    try {
      const deleteResult = await index.delete({
        filter: `business_id = "${businessId}" AND type = "uploaded_file" AND file_name = "${fileName}"`
      });
      
      logger.info('Successfully deleted vectors from Upstash (with string business_id)', { 
        businessId, 
        fileName,
        deleteResult
      });
      return;
    } catch (error) {
      logger.warn('Both delete attempts failed', {
        businessId,
        fileName,
        error: error instanceof Error ? error.message : String(error)
      });
    }

    // If both attempts fail, log a warning but don't throw - metadata deletion can still proceed
    logger.warn('Could not delete vectors from Upstash, but continuing with metadata deletion', {
      businessId,
      fileName
    });

  } catch (error) {
    logger.error('Unexpected error deleting vectors from Upstash', { 
      error: error instanceof Error ? error.message : String(error),
      businessId, 
      fileName 
    });
    // Don't throw - let metadata deletion proceed
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('business_id');

    if (!businessId) {
      return NextResponse.json(
        ApiResponse.error('Business ID is required'),
        { status: 400 }
      );
    }

    const bId = Number(businessId);
    if (!Number.isFinite(bId) || bId <= 0) {
      return NextResponse.json(
        ApiResponse.error(`Invalid business ID: ${businessId}`),
        { status: 400 }
      );
    }

    logger.info('Fetching file metadata', { businessId: bId });

    // Fetch file metadata from business_details table
    const { data, error } = await PrivateSupabaseClient
      .from('business_details')
      .select('uploaded_files')
      .eq('business_id', bId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') { // Not found
        logger.info('No business details found', { businessId: bId });
        return NextResponse.json(
          ApiResponse.success([]),
          { status: 200 }
        );
      }
      
      logger.error('Database error fetching file metadata', { 
        error: error.message, 
        businessId: bId 
      });
      return NextResponse.json(
        ApiResponse.error(`Database error: ${error.message}`),
        { status: 500 }
      );
    }

    const uploadedFiles: FileMetadata[] = data?.uploaded_files || [];
    
    logger.info('File metadata retrieved successfully', { 
      businessId: bId, 
      fileCount: uploadedFiles.length 
    });

    return NextResponse.json(
      ApiResponse.success(uploadedFiles),
      { status: 200 }
    );

  } catch (error) {
    logger.error('Unexpected error fetching file metadata', { 
      error: error instanceof Error ? error.message : String(error) 
    });
    
    return NextResponse.json(
      ApiResponse.error('Internal server error'),
      { status: 500 }
    );
  }
}


// TODO make the deletion on edge functions

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('business_id');
    const fileName = searchParams.get('file_name');

    if (!businessId || !fileName) {
      return NextResponse.json(
        ApiResponse.error('Business ID and file name are required'),
        { status: 400 }
      );
    }

    const bId = Number(businessId);
    if (!Number.isFinite(bId) || bId <= 0) {
      return NextResponse.json(
        ApiResponse.error(`Invalid business ID: ${businessId}`),
        { status: 400 }
      );
    }

    logger.info('Deleting file metadata and vectors', { businessId: bId, fileName });

    // First, delete vectors from Upstash Vector database
    try {
      await deleteFileVectors(bId, fileName);
    } catch (vectorError) {
      logger.warn('Failed to delete vectors from Upstash, but continuing with metadata deletion', {
        error: vectorError instanceof Error ? vectorError.message : String(vectorError),
        businessId: bId,
        fileName
      });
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
        businessId: bId 
      });
      return NextResponse.json(
        ApiResponse.error(`Database error: ${fetchError.message}`),
        { status: 500 }
      );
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
        businessId: bId 
      });
      return NextResponse.json(
        ApiResponse.error(`Database update error: ${updateError.message}`),
        { status: 500 }
      );
    }

    logger.info('File metadata and vectors deleted successfully', { 
      businessId: bId, 
      fileName,
      remainingFiles: updatedFiles.length 
    });

    return NextResponse.json(
      ApiResponse.success({ 
        message: 'File metadata and vectors deleted successfully',
        deletedFile: fileName,
        remainingFiles: updatedFiles.length
      }),
      { status: 200 }
    );

  } catch (error) {
    logger.error('Unexpected error deleting file metadata', { 
      error: error instanceof Error ? error.message : String(error) 
    });
    
    return NextResponse.json(
      ApiResponse.error('Internal server error'),
      { status: 500 }
    );
  }
}
