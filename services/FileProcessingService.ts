import { CohereClient } from "cohere-ai";
import { Index } from "@upstash/vector";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { ApiResponse, ApiResponseType } from "../app/lib/api/response";
import * as path from 'path';
import { getLogger } from "@/app/core/logger";
import { PrivateSupabaseClient } from "../app/lib/api/privateSupabaseClient";
import config from "../app/core/config";
import { randomUUID } from "crypto";
import { FileMetadata } from "@/app/(pages)/dashboard/[b_id]/copilots/[id]/knowledge-base/files/page";

// Types
type FileDocEntry = {
  name: string;
  id: string;
  text: string;
  fileName: string;
  fileType: string;
};

type ProcessedFile = {
  fileName: string;
  fileType: string;
  textLength: number;
  chunks: number;
};

type FileProcessingResult = {
  success: boolean;
  message: string;
  processedFiles: ProcessedFile[];
  totalChunks: number;
  totalCharacters: number;
};

// File Processing Service
export class FileProcessingService {
  private logger: any;
  private cohere: CohereClient;
  private index: Index;
  private readonly FILE_TYPE = "uploaded_file";
  private readonly SUPPORTED_TYPES = ['.txt', '.md', '.docx']; // TODO add pdf later

  constructor() {
    this.logger = getLogger("FileProcessingService");
    
    // Initialize Cohere client
    if (!process.env.COHERE_KEY) {
      throw new Error("COHERE_KEY environment variable is required");
    }
    this.cohere = new CohereClient({ token: process.env.COHERE_KEY });

    // Initialize Upstash Vector index
    if (!process.env.UPSTASH_VECTOR_REST_URL || !process.env.UPSTASH_VECTOR_REST_TOKEN) {
      throw new Error("Upstash Vector environment variables are required");
    }
    this.index = new Index({
      url: process.env.UPSTASH_VECTOR_REST_URL,
      token: process.env.UPSTASH_VECTOR_REST_TOKEN,
    });
  }

  // Validate environment variables
  private validateEnvironment(): void {
    const requiredVars = [
      'COHERE_KEY',
      'UPSTASH_VECTOR_REST_URL',
      'UPSTASH_VECTOR_REST_TOKEN'
    ];

    const missing = requiredVars.filter(varName => !process.env[varName]);
    
    if (missing.length > 0) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
  }

  // Validate workspace ID
  private validateWorkspaceId(workspaceId: string): number {
    const wId = Number(workspaceId);
    if (!Number.isFinite(wId) || wId <= 0) {
      throw new Error(`Invalid workspaceId: ${workspaceId}`);
    }
    return wId;
  }

  // Validate files
  private validateFiles(files: File[]): void {
    if (!files || files.length === 0) {
      throw new Error("No files provided");
    }

    // Check file types
    const invalidFiles = files.filter(file => {
      const extension = path.extname(file.name).toLowerCase();
      return !this.SUPPORTED_TYPES.includes(extension);
    });

    if (invalidFiles.length > 0) {
      throw new Error(
        `Unsupported file types: ${invalidFiles.map(f => f.name).join(', ')}. ` +
        `Supported types: ${this.SUPPORTED_TYPES.join(', ')}`
      );
    }
  }


  // Embed texts using Cohere
  private async embedTexts(
    texts: string[],
    inputType: "search_document" | "search_query" = "search_document"
  ): Promise<number[][]> {
    const maxAttempts = 3;
    let lastError: any = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const resp = await this.cohere.embed({
          texts,
          model: "embed-multilingual-v3.0",
          inputType,
        });

        const embeddings = Array.isArray(resp.embeddings)
          ? (resp.embeddings as number[][])
          : (resp.embeddings as any).float;

        return embeddings as number[][];
      } catch (err) {
        lastError = err;
        this.logger.warn(`Embedding attempt ${attempt} failed:`, err);

        if (attempt < maxAttempts) {
          const delay = 250 * attempt;
          await new Promise((r) => setTimeout(r, delay));
        }
      }
    }

    throw lastError || new Error("Failed to embed texts after all retry attempts");
  }

  // Extract text from PDF using multiple approaches
  private async extractTextFromPDF(buffer: Buffer): Promise<string> {
    let pdfParseSuccess = false;
    let pdfJsSuccess = false;
    
    // Approach 1: Try pdf-parse with better error handling
    try {
      this.logger.debug('Attempting PDF parsing with pdf-parse...');
      const result = await this.parseWithPdfParse(buffer);
      pdfParseSuccess = true;
      return result;
    } catch (error) {
      this.logger.warn('pdf-parse failed:', error instanceof Error ? error.message : String(error));
    }

    // Approach 2: Try pdfjs-dist with better error handling
    try {
      this.logger.debug('Attempting PDF parsing with pdfjs-dist...');
      const result = await this.parseWithPdfJs(buffer);
      pdfJsSuccess = true;
      return result;
    } catch (error) {
      this.logger.warn('pdfjs-dist failed:', error instanceof Error ? error.message : String(error));
    }

    // If both primary methods failed, reject the PDF
    if (!pdfParseSuccess && !pdfJsSuccess) {
      this.logger.error('Both PDF parsing methods failed - rejecting PDF upload');
      throw new Error(
        'PDF could not be parsed. The PDF may be image-based, encrypted, or corrupted. ' +
        'Please ensure the PDF contains extractable text or convert it to a text format before uploading.'
      );
    }

    // This should never be reached, but just in case
    throw new Error('PDF parsing failed unexpectedly');
  }

  // Parse PDF using pdf-parse library
  private async parseWithPdfParse(buffer: Buffer): Promise<string> {
    try {
      // Import pdf-parse dynamically
      const pdfParse = await import('pdf-parse');
      
      this.logger.debug('Passing buffer to pdf-parse', { 
        bufferLength: buffer.length,
        bufferType: typeof buffer,
        isBuffer: Buffer.isBuffer(buffer)
      });
      
      // Use the default export directly with the buffer
      const data = await (pdfParse.default as any)(buffer);
      let text = data.text || '';
      text = text.replace(/\s+/g, ' ').trim();
      
      if (!text || text.length === 0) {
        throw new Error('No text content found in PDF');
      }
      
      this.logger.debug('Successfully parsed PDF with pdf-parse', { textLength: text.length });
      return text;
    } catch (error) {
      throw new Error(`pdf-parse failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // Parse PDF using pdfjs-dist library
  private async parseWithPdfJs(buffer: Buffer): Promise<string> {
    try {
      // Only run in server environment
      if (typeof window !== 'undefined') {
        throw new Error('pdfjs-dist can only run in server environment');
      }
      
      // Lazy-load pdfjs inside server-only code to avoid bundling issues
      const pdfjsLib = await import("pdfjs-dist");
      
      this.logger.debug('Passing buffer to pdfjs-dist', { 
        bufferLength: buffer.length,
        bufferType: typeof buffer,
        isBuffer: Buffer.isBuffer(buffer)
      });
      
      // Ensure we have the getDocument function
      if (!pdfjsLib.getDocument) {
        throw new Error('pdfjs-dist getDocument function not available');
      }
      
      const loadingTask = pdfjsLib.getDocument({ 
        data: new Uint8Array(buffer),
        verbosity: 0
      });
      
      const pdf = await loadingTask.promise;
      let fullText = '';
      
      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(' ');
        
        fullText += pageText + '\n';
      }
      
      fullText = fullText.replace(/\s+/g, ' ').trim();
      
      if (!fullText || fullText.length === 0) {
        throw new Error('No text content found in PDF');
      }
      
      this.logger.debug('Successfully parsed PDF with pdfjs-dist', { textLength: fullText.length });
      return fullText;
    } catch (error) {
      throw new Error(`pdfjs-dist failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }



  // Extract text from TXT/MD files
  private async extractTextFromTXT(buffer: Buffer): Promise<string> {
    try {
      return buffer.toString('utf-8');
    } catch (error) {
      throw new Error(`Failed to extract text from TXT: ${error}`);
    }
  }

  // Extract text from Word (.docx) files
  private async extractTextFromDOCX(buffer: Buffer): Promise<string> {
    try {
      // Import mammoth dynamically
      const mammoth = await import('mammoth');
      
      this.logger.debug('Processing DOCX file with mammoth', { 
        bufferLength: buffer.length,
        bufferType: typeof buffer,
        isBuffer: Buffer.isBuffer(buffer)
      });
      
      const result = await mammoth.extractRawText({ buffer });
      let text = result.value || '';
      text = text.replace(/\s+/g, ' ').trim();
      
      if (!text || text.length === 0) {
        throw new Error('No text content found in DOCX file');
      }
      
      this.logger.debug('Successfully parsed DOCX file', { textLength: text.length });
      return text;
    } catch (error) {
      throw new Error(`Failed to extract text from DOCX: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // Process a single file and extract text
  private async processFile(file: File): Promise<string> {
    this.logger.debug("Processing file", {
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type
    });

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = file.name;
    const fileExtension = path.extname(fileName).toLowerCase();

    this.logger.debug("File buffer created", {
      fileName,
      fileExtension,
      bufferLength: buffer.length
    });

    let extractedText: string;

    try {
      switch (fileExtension) {
        // case '.pdf':
        //   extractedText = await this.extractTextFromPDF(buffer);
        //   break;
        case '.txt':
        case '.md':
          extractedText = await this.extractTextFromTXT(buffer);
          break;
        case '.docx':
          extractedText = await this.extractTextFromDOCX(buffer);
          break;
        default:
          throw new Error(`Unsupported file type: ${fileExtension}`);
      }

      this.logger.debug("Text extracted successfully", {
        fileName,
        textLength: extractedText.length
      });

      return extractedText;
    } catch (error) {
      // For PDF files, if parsing fails, we want to reject the entire file
      if (fileExtension === '.pdf') {
        this.logger.error(`PDF file ${fileName} could not be processed`, {
          error: error instanceof Error ? error.message : String(error)
        });
        throw new Error(`${fileName}: ${error instanceof Error ? error.message : String(error)}`);
      }
      
      // For other file types, re-throw the original error
      throw error;
    }
  }

  // Build documents from uploaded files
  private buildFileDocs(files: File[], workspaceId: string): FileDocEntry[] {
    const docs: FileDocEntry[] = [];

    files.forEach((file, index) => {
      const fileExtension = path.extname(file.name).toLowerCase();
      const fileName = path.basename(file.name, fileExtension);
      const id = `file_${workspaceId}_${index}_${Date.now()}`;
      
      docs.push({
        name: this.FILE_TYPE,
        id,
        text: "", // Will be populated after processing
        fileName: file.name,
        fileType: fileExtension,
      });
    });

    return docs;
  }

  // Main method to process uploaded files
  async processUploadedFiles(
    workspaceId: string,
    copilotId: string,
    files: File[]
  ): Promise<ApiResponseType<FileProcessingResult>> {
    try {
      this.logger.info("Starting file processing", {
        workspaceId,
        copilotId,
        fileCount: files.length,
        fileNames: files.map(f => f.name),
      });

      // Validate inputs
      this.validateEnvironment();
      const wId = this.validateWorkspaceId(workspaceId);
      const cId = this.validateWorkspaceId(copilotId);

      this.validateFiles(files);

      this.logger.info("Validation passed", { workspaceId: wId });

      // Process files and extract text
      const docs = this.buildFileDocs(files, workspaceId);
      const processedDocs: FileDocEntry[] = [];
      const failedFiles: string[] = [];
      const fileMetadata: FileMetadata[] = [];

      
      // Get existing file metadata
      const {data : existingMetadata, error: metadataError} = await PrivateSupabaseClient
        .from("business_details")
        .select("uploaded_files")
        .eq("business_id", wId) // TODO: will be changed to workspace_id when we change the table and column names 
        .eq("copilot_id", cId);

      if(metadataError){
        this.logger.error("Failed to fetch existing file metadata", { workspaceId: wId, copilotId: cId, error: metadataError.message });
      } else if(existingMetadata && existingMetadata.length > 0){
        this.logger.info("Existing file metadata fetched", { workspaceId: wId, copilotId: cId, existingFileCount: (existingMetadata[0].uploaded_files as FileMetadata[] || []).length });
        const existingFiles = existingMetadata[0].uploaded_files as FileMetadata[] || [];
        fileMetadata.push(...existingFiles);
      }
   
      for (let i = 0; i < files.length; i++) {
        const doc = docs[i];
        try {
          const file = files[i];
          
          const extractedText = await this.processFile(file);
          
          if (!extractedText || extractedText.trim().length === 0) {
            this.logger.warn("No text extracted from file", {
              fileName: file.name,
            });
            failedFiles.push(`${file.name}: No text content found`);
            
            // Add failed file to metadata
            fileMetadata.push({
              id: doc.id,
              fileName: file.name,
              fileType: path.extname(file.name).toLowerCase(),
              fileSize: file.size,
              uploadDate: new Date().toISOString(),
              textLength: 0,
              chunks: 0,
              status: 'failed'
            });
            continue;
          }

          processedDocs.push({
            ...doc,
            text: extractedText,
          });

          this.logger.debug("File processed successfully", {
            fileName: file.name,
            textLength: extractedText.length,
          });
        } catch (error) {
          const fileName = files[i].name;
          const fileExtension = path.extname(fileName).toLowerCase();
          const errorMessage = error instanceof Error ? error.message : String(error);
          
          this.logger.error("Failed to process file", {
            fileName,
            error: errorMessage,
          });
          
          // Add failed file to metadata
          fileMetadata.push({
            id: doc.id,
            fileName,
            fileType: fileExtension,
            fileSize: files[i].size,
            uploadDate: new Date().toISOString(),
            textLength: 0,
            chunks: 0,
            status: 'failed'
          });
          
          // For PDF files, add to failed files list
          if (fileExtension === '.pdf') {
            failedFiles.push(fileName);
          } else {
            // For other file types, continue processing but log the failure
            failedFiles.push(`${fileName}: ${errorMessage}`);
          }
        }
      }

      // If we have failed files, provide detailed feedback
      if (failedFiles.length > 0) {
        const failedMessage = failedFiles.length === files.length 
          ? `All ${files.length} files failed to process. Failed files: ${failedFiles.join(', ')}`
          : `${failedFiles.length} files failed to process. Failed files: ${failedFiles.join(', ')}`;
        
        this.logger.warn("Some files failed to process", { failedFiles });
        
        if (processedDocs.length === 0) {
          return ApiResponse.error(failedMessage);
        }
      }

      if (processedDocs.length === 0) {
        this.logger.warn("No files could be processed successfully");
        return ApiResponse.error("No files could be processed successfully");
      }

      this.logger.info("File processing completed", {
        processedCount: processedDocs.length,
        totalFiles: files.length,
      });

      // Chunk and embed processed documents
      const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1200,
        chunkOverlap: 150,
      });

      const vectors: Array<{ id: string; vector: number[]; metadata: any }> = [];
      const processedFiles: ProcessedFile[] = [];

      for (const doc of processedDocs) {
        try {
          this.logger.debug("Chunking document", {
            docId: doc.id,
            fileName: doc.fileName,
            textLength: doc.text.length,
          });

          const chunks = await splitter.splitText(doc.text);
          if (chunks.length === 0) {
            this.logger.warn("No chunks produced for document", {
              docId: doc.id,
              fileName: doc.fileName,
            });
            continue;
          }

          this.logger.debug("Text split into chunks", {
            docId: doc.id,
            chunkCount: chunks.length,
          });

          const embeddings = await this.embedTexts(chunks, "search_document");
          this.logger.debug("Embeddings generated", {
            docId: doc.id,
            embeddingCount: embeddings.length,
          });

          embeddings.forEach((vector, idx) => {
            if (typeof chunks[idx] === "object" && chunks[idx] !== null) {
              chunks[idx] = JSON.stringify(chunks[idx]);
            }
            vectors.push({
              id: `${wId}-${cId}-${doc.id}-${idx}`,
              vector,
              metadata: {
                workspace_id: wId,
                copilot_id : cId,
                type: this.FILE_TYPE,
                file_id: doc.id,
                file_type: doc.fileType,
                text: chunks[idx],
                source: "file_upload",
              },
            });
          });

          // Find the original file to get its size
          const originalFile = files.find(f => f.name === doc.fileName);
          
          processedFiles.push({
            fileName: doc.fileName,
            fileType: doc.fileType,
            textLength: doc.text.length,
            chunks: chunks.length,
          });

          // Add successful file to metadata
          fileMetadata.push({
            id : doc.id,
            fileName: doc.fileName,
            fileType: doc.fileType,
            fileSize: originalFile?.size || 0,
            uploadDate: new Date().toISOString(),
            textLength: doc.text.length,
            chunks: chunks.length,
            status: 'processed'
          });
        } catch (error) {
          this.logger.error("Failed to process document", {
            docId: doc.id,
            fileName: doc.fileName,
            error,
          });
          // Continue with other documents
        }
      }

      this.logger.info("Text processing completed", { totalVectors: vectors.length });

      if (vectors.length === 0) {
        this.logger.warn("No vectors produced; nothing to index", { workspaceId: wId, copilotId: cId });
        return ApiResponse.error("No chunks produced; nothing to index.");
      }

      // Save file metadata to database
      if (fileMetadata.length > 0) {
        try {
          await this.saveFileMetadata(wId, fileMetadata);
        } catch (error) {
          this.logger.warn("Failed to save file metadata, but continuing with vector processing", {
            error: error instanceof Error ? error.message : String(error),
            workspaceId: wId,
            copilotId: cId,
          });
        }
      }

      // Bulk upsert to Upstash Vector
      try {
        this.logger.info("Starting vector upsert", {
          vectorCount: vectors.length,
          workspaceId: wId,
          copilotId: cId,
        });

        const upsertResult = await this.index.upsert(vectors as any);
        this.logger.info("Vector upsert completed successfully", {
          upsertResult,
          workspaceId: wId,
          copilotId: cId,
        });

        const totalCharacters = processedFiles.reduce((sum, file) => sum + file.textLength, 0);
        
        // Create success message with failure information if any
        let successMessage = `Successfully processed ${processedFiles.length} files and indexed ${vectors.length} chunks`;
        if (failedFiles.length > 0) {
          successMessage += `. Note: ${failedFiles.length} files failed to process: ${failedFiles.join(', ')}`;
        }
        
        const result: FileProcessingResult = {
          success: true,
          message: successMessage,
          processedFiles,
          totalChunks: vectors.length,
          totalCharacters,
        };

        return ApiResponse.success(result);
      } catch (e: any) {
        const errorMessage = `Upstash upsert failed: ${e?.message || e}`;
        this.logger.error(errorMessage, {
          error: e,
          workspaceId: wId,
          copilotId: cId, 
          vectorCount: vectors.length,
        });
        return ApiResponse.error(errorMessage);
      }
    } catch (error) {
      this.logger.error("File processing service error:", error);
      return ApiResponse.error(
        error instanceof Error ? error.message : String(error)
      );
    }
  }

  // Get supported file types
  getSupportedFileTypes(): string[] {
    return [...this.SUPPORTED_TYPES];
  }

  // Validate file type
  isFileTypeSupported(fileName: string): boolean {
    const extension = path.extname(fileName).toLowerCase();
    return this.SUPPORTED_TYPES.includes(extension);
  }

  // Save file metadata to business_details table
  private async saveFileMetadata(
    workspaceId: number,
    fileMetadata: FileMetadata[]
  ): Promise<void> {
    try {
      this.logger.info("Saving file metadata to database", {
        workspaceId,
        fileCount: fileMetadata.length,
      });

      // Get existing uploaded_files data
      const { data: existingData, error: fetchError } = await PrivateSupabaseClient
        .from("business_details")
        .select("uploaded_files")
        .eq("business_id", workspaceId)
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 is "not found"
        throw new Error(`Failed to fetch existing file metadata: ${fetchError.message}`);
      }

      // Merge with existing data
      const existingFiles: FileMetadata[] = existingData?.uploaded_files || [];
      const updatedFiles = [...existingFiles, ...fileMetadata];

      // Update the database
      const { error: updateError } = await PrivateSupabaseClient
        .from("business_details")
        .update({ uploaded_files: updatedFiles })
        .eq("business_id", workspaceId);

      if (updateError) {
        throw new Error(`Failed to update file metadata: ${updateError.message}`);
      }

      this.logger.info("File metadata saved successfully", {
        workspaceId,
        totalFiles: updatedFiles.length,
      });
    } catch (error) {
      this.logger.error("Failed to save file metadata", {
        error: error instanceof Error ? error.message : String(error),
        workspaceId,
      });
      throw error;
    }
  }

  // Get service status and capabilities
  getServiceStatus(): {
    pdfProcessingEnabled: boolean;
    supportedTypes: string[];
    environmentValid: boolean;
    maxFileSizeMB: number;
  } {
    return {
      pdfProcessingEnabled: process.env.DISABLE_PDF_PROCESSING !== 'true',
      supportedTypes: this.SUPPORTED_TYPES,
      environmentValid: !!(
        process.env.COHERE_KEY &&
        process.env.UPSTASH_VECTOR_REST_URL &&
        process.env.UPSTASH_VECTOR_REST_TOKEN
      ),
      maxFileSizeMB: Number(config.MAX_FILE_UPLOAD_STORAGE_MB) || 3,
    };
  }
}
