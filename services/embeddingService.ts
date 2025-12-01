/**
 * Embedding Service - Frontend
 * Handles text embedding, chunking, and vector database operations
 * Mirrors the backend embedding service functionality
 */

import { getLogger } from '@/app/core';
import { config } from '@/app/core/config';
import { EmbeddedDocumentMetadata } from '@/app/lib/types/types';

const logger = getLogger('EmbeddingService');

export interface EmbeddingOptions {
  model?: string;
  inputType?: 'search_query' | 'search_document' | 'classification' | 'clustering';
}

export interface ChunkingOptions {
  chunkSize?: number;
  chunkOverlap?: number;
  separators?: string[];
}

export interface VectorQueryOptions {
  topK?: number;
  includeMetadata?: boolean;
  filter?: string;
}

export interface VectorQueryResult {
  id: string;
  score: number;
  vector?: number[];
  metadata?: Record<string, any>;
}

export interface VectorQueryResponse {
  result: VectorQueryResult[];
  usage?: {
    readUnits: number;
  };
}

export interface EmbedRequest {
  texts: string[];
  model?: string;
  inputType?: string;
}

export interface EmbedResponse {
  embeddings: number[][];
  usage?: {
    tokens: number;
  };
}

export interface UpsertData {
  id: string;
  vector: number[];
  metadata?: Record<string, any>;
}

class EmbeddingService {
  private cohereApiKey: string;
  private upstashUrl: string;
  private upstashToken: string;
  private headers: Record<string, string>;

  constructor() {
    // Get configuration from environment
    this.cohereApiKey = config.COHERE_KEY;
    this.upstashUrl = config.UPSTASH_VECTOR_REST_URL;
    this.upstashToken = config.UPSTASH_VECTOR_REST_TOKEN;

    if (!this.cohereApiKey) {
      logger.warn('COHERE_KEY not found in environment variables');
    }

    if (!this.upstashUrl || !this.upstashToken) {
      logger.warn('Upstash Vector configuration missing in environment variables');
    }

    this.headers = {
      'Authorization': `Bearer ${this.upstashToken}`,
      'Content-Type': 'application/json',
    };

    logger.info('Embedding service initialized');
  }

  /**
   * Chunk text into smaller pieces for embedding
   */
  static chunkText(text: string, options: ChunkingOptions = {}): string[] {
    const {
      chunkSize = 300,
      chunkOverlap = 100,
      separators = ['\n\n', '\n', '. ', '! ', '? ', '; ', ': ', ' ', '']
    } = options;

    logger.info(`Chunking text into ${chunkSize} character chunks with ${chunkOverlap} overlap`);

    if (text.length <= chunkSize) {
      return [text];
    }

    const chunks: string[] = [];
    let start = 0;

    while (start < text.length) {
      let end = Math.min(start + chunkSize, text.length);
      
      // If we're not at the end of the text, try to find a good split point
      if (end < text.length) {
        let bestSplit = end;
        
        // Look for separators in reverse order of preference
        for (const separator of separators) {
          const lastIndex = text.lastIndexOf(separator, end);
          if (lastIndex > start + chunkSize * 0.5) { // Don't split too early
            bestSplit = lastIndex + separator.length;
            break;
          }
        }
        
        end = bestSplit;
      }

      const chunk = text.slice(start, end).trim();
      if (chunk) {
        chunks.push(chunk);
      }

      // Move start position with overlap
      start = Math.max(start + chunkSize - chunkOverlap, end);
    }

    logger.info(`Created ${chunks.length} text chunks`);
    return chunks;
  }

  /**
   * Embed text using Cohere API
   */
  async embedText(
    texts: string | string[], 
    options: EmbeddingOptions = {}
  ): Promise<number[][]> {
    const {
      model = 'embed-multilingual-v3.0',
      inputType = 'search_document'
    } = options;

    const textsArray = Array.isArray(texts) ? texts : [texts];
    
    logger.info(`Embedding ${textsArray.length} text(s) with model: ${model}`);

    try {
      const response = await fetch('https://api.cohere.ai/v1/embed', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.cohereApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          texts: textsArray,
          model,
          input_type: inputType,
        }),
      });

      if (!response.ok) {
        throw new Error(`Cohere API error: ${response.status} ${response.statusText}`);
      } 

      const data: EmbedResponse = await response.json();
      
      logger.info(`Successfully embedded ${textsArray.length} text(s), vector length: ${data.embeddings[0]?.length}`);
      
      return data.embeddings;
    } catch (error) {
      logger.error('Error embedding text', error);
      throw error;
    }
  }

  /**
   * Embed search query (optimized for search)
   */
  async embedSearchQuery(query: string): Promise<number[]> {
    logger.info(`Embedding search query: ${query.substring(0, 50)}...`);
    
    const embeddings = await this.embedText(query, {
      inputType: 'search_query'
    });
    
    return embeddings[0];
  }

  /**
   * Query vector database with similarity search
   */
  async queryVectorDB(
    vector: number[], 
    businessId: number, 
    filterValues: string[] = ['product'],
    options: VectorQueryOptions = {}
  ): Promise<VectorQueryResponse> {
    const {
      topK = config.GLOBAL_TOP_K,
      includeMetadata = true,
    } = options;

    logger.info(`Querying vector database for business ${businessId} with filters: ${filterValues.join(', ')}`);

    try {
      // Try each filter value until we get results
      for (const filterValue of filterValues) {
        const filter = `business_id = ${businessId} and type = '${filterValue}'`;
        
        const queryBody = {
          vector,
          topK,
          includeMetadata,
          filter,
        };

        logger.debug(`Querying with filter: ${filter}`);

        const response = await fetch(`${this.upstashUrl}/query`, {
          method: 'POST',
          headers: this.headers,
          body: JSON.stringify(queryBody),
        });

        if (!response.ok) {
          throw new Error(`Upstash Vector API error: ${response.status} ${response.statusText}`);
        }

        const data: VectorQueryResponse = await response.json();
        
        if (data.result && data.result.length > 0) {
          logger.info(`Vector database query successful, returned ${data.result.length} results`);
          return data;
        }
      }

      // If no results found with any filter
      logger.info('No results found in vector database');
      return { result: [] };
      
    } catch (error) {
      logger.error('Error querying vector database', error);
      throw error;
    }
  }

  /**
   * Store/upsert vectors in the database
   */
  async upsertVectors(data: UpsertData[]): Promise<void> {
    logger.info(`Upserting ${data.length} vectors to database`);

    try {
      // Log the first vector data for debugging
      if (data.length > 0) {
        const firstVector = data[0];
        logger.debug(`Sample vector data:`, {
          id: firstVector.id,
          vector_length: firstVector.vector.length,
          metadata_keys: firstVector.metadata ? Object.keys(firstVector.metadata) : [],
          metadata_sample: firstVector.metadata ? {
            type: firstVector.metadata.type,
            product_id: firstVector.metadata.product_id,
            business_id: firstVector.metadata.business_id
          } : null
        });
      }

      const response = await fetch(`${this.upstashUrl}/upsert`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorText = await response.text();
        logger.error(`Upstash Vector API error response: ${errorText}`);
        throw new Error(`Upstash Vector API error: ${response.status} ${response.statusText}`);
      }

      logger.info(`Successfully upserted ${data.length} vectors`);
    } catch (error) {
      logger.error('Error upserting vectors', error);
      throw error;
    }
  }


  /**
   * Store business data (text + metadata) in vector database
   */
  async storeBusinessData(
    copilotId: number,
    text: string,
    metadata: EmbeddedDocumentMetadata,
    options: ChunkingOptions = {}
  ): Promise<void> {
    logger.info(`Storing business data for copilot ${copilotId}`);

    try {
      // 1. Chunk the text
      const chunks = EmbeddingService.chunkText(text, options);
      
      // 2. Embed all chunks
      const embeddings = await this.embedText(chunks);
      
      // 3. Prepare upsert data
      const upsertData: UpsertData[] = chunks.map((chunk, index) => ({
        id: `copilot_${copilotId}_${metadata.type}_${metadata.workspace_id}_${index}`,
        vector: embeddings[index],
        metadata: {
          ...metadata,
          copilot_id: copilotId,
          text: chunk,
          chunk_index: index,
          total_chunks: chunks.length,
          created_at: new Date().toISOString(),
        },
      }));

      // 4. Store in vector database
      await this.upsertVectors(upsertData);
      
      logger.info(`Successfully stored business data: ${chunks.length} chunks embedded and stored`);
    } catch (error) {
      logger.error('Error storing business data', error);
      throw error;
    }
  }


  /**
   * Delete vectors by workspace ID
   */
  async deleteBusinessData(workspaceId: number, type?: string): Promise<void> {
    logger.info(`Deleting data for business ${workspaceId}${type ? ` of type ${type}` : ''}`);

    try {
      let filter = `workspace_id = ${workspaceId}`;
      if (type) {
        filter += ` and type = '${type}'`;
      }

      const response = await fetch(`${this.upstashUrl}/delete`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify({ filter }),
      });

      if (!response.ok) {
        throw new Error(`Upstash Vector API error: ${response.status} ${response.statusText}`);
      }

      logger.info(`Successfully deleted data for business ${workspaceId}`);
    } catch (error) {
      logger.error('Error deleting business data', error);
      throw error;
    }
  }

  /**
   * Get vector database stats
   */
  async getStats(): Promise<any> {
    try {
      const response = await fetch(`${this.upstashUrl}/info`, {
        method: 'GET',
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Upstash Vector API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      logger.error('Error getting vector database stats', error);
      throw error;
    }
  }

}

// Export singleton instance
export const embeddingService = new EmbeddingService();

export default embeddingService;
