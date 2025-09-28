import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "@/app/lib/api/response";
import { FileProcessingService } from "@/services/FileProcessingService";
import logger from "@/app/core/logger";

export async function POST(req: NextRequest) {
  try {
    // Parse the form data
    const formData = await req.formData();
    const businessId = formData.get('business_id') as string;
    const files = formData.getAll('files') as File[];

    // Validate business ID
    if (!businessId) {
      return NextResponse.json(ApiResponse.error("business_id is required"), {
        status: 400,
      });
    }

    // Validate files
    if (!files || files.length === 0) {
      return NextResponse.json(ApiResponse.error("At least one file is required"), {
        status: 400,
      });
    }

    // Filter out empty files
    const validFiles = files.filter(file => file.size > 0);
    
    if (validFiles.length === 0) {
      return NextResponse.json(ApiResponse.error("All uploaded files are empty"), {
        status: 400,
      });
    }

    logger.info("Starting file upload process", {
      businessId,
      fileCount: validFiles.length,
      fileNames: validFiles.map(f => f.name),
      fileSizes: validFiles.map(f => f.size),
    });

    // Initialize the file processing service
    const fileProcessingService = new FileProcessingService();
    
    // Process the uploaded files
    const result = await fileProcessingService.processUploadedFiles(businessId, validFiles);

    if (!result.success) {
      const errorMessage = result.message || 'Unknown error occurred during file processing';
      
      logger.error("File processing failed", { 
        businessId, 
        error: errorMessage 
      });
      
      // Determine appropriate status code based on error type
      const statusCode = errorMessage.includes('failed to process') ? 400 : 500;
      
      return NextResponse.json(
        ApiResponse.error(errorMessage),
        { status: statusCode }
      );
    }

    logger.info("File upload process completed successfully", {
      businessId,
      processedFiles: validFiles.length,
      message: result.message,
      result: result.data,
    });

    // Format success message with detailed information
    const resultData = result.data as any;
    const successMessage = resultData 
      ? `Successfully processed ${resultData.processedFiles?.length || 0} files (${(resultData.totalCharacters / 1000).toFixed(1)}K characters) and indexed ${resultData.totalChunks} chunks`
      : result.message;

    return NextResponse.json(
      ApiResponse.success(successMessage),
      { status: 200 }
    );

  } catch (err: any) {
    logger.error("Unexpected error in file upload route:", err);
    return NextResponse.json(
      ApiResponse.error(err?.message || String(err)),
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const businessId = searchParams.get('business_id');

    if (!businessId) {
      return NextResponse.json(ApiResponse.error("business_id is required"), {
        status: 400,
      });
    }

    // TODO: Implement file listing functionality
    // This would query the vector database to get uploaded files metadata
    
    return NextResponse.json(
      ApiResponse.success("File listing functionality not yet implemented"),
      { status: 200 }
    );

  } catch (err: any) {
    logger.error("Unexpected error in file listing route:", err);
    return NextResponse.json(
      ApiResponse.error(err?.message || String(err)),
      { status: 500 }
    );
  }
}
