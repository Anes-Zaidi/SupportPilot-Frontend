import { CohereClient } from "cohere-ai";
import { Index } from "@upstash/vector";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import type {
  AgentConfig,
  FAQ,
  BusinessPolicies,
  KnowledgeBaseConfig,
} from "../types/businessConfig.types";
import type { BusinessDetails } from "../types/business.types";
import { ApiResponse, ApiResponseType } from "../api/response";
import { PrivateSupabaseClient } from "../api/privateSupabaseClient";
import { NextResponse } from "next/server";

// Simple logger service
class Logger {
  private context: string;

  constructor(context: string) {
    this.context = context;
  }

  info(message: string, data?: any) {
    console.log(`[INFO] [${this.context}] ${message}`, data || "");
  }

  warn(message: string, data?: any) {
    console.warn(`[WARN] [${this.context}] ${message}`, data || "");
  }

  error(message: string, error?: any) {
    console.error(`[ERROR] [${this.context}] ${message}`, error || "");
  }

  debug(message: string, data?: any) {
    if (process.env.NODE_ENV === "development") {
      console.log(`[DEBUG] [${this.context}] ${message}`, data || "");
    }
  }
}

type DocEntry = {
  name: string;
  id: string; // stable per source item (e.g., faq_1)
  text: string;
};

const BUSINESS_INFO_TYPE = "business_info";

const cohere = new CohereClient({ token: process.env.COHERE_KEY! });

const index = new Index({
  url: process.env.UPSTASH_VECTOR_REST_URL!,
  token: process.env.UPSTASH_VECTOR_REST_TOKEN!,
});

// Embed a batch of texts with retry and correct inputType
async function embedTexts(
  texts: string[],
  inputType: "search_document" | "search_query" = "search_document"
): Promise<number[][]> {
  const maxAttempts = 3;
  let lastError: any = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const resp = await cohere.embed({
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
      console.warn(`Embedding attempt ${attempt} failed:`, err);

      if (attempt < maxAttempts) {
        const delay = 250 * attempt;
        console.log(`Retrying in ${delay}ms...`);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  throw (
    lastError || new Error("Failed to embed texts after all retry attempts")
  );
}

function buildDocs(config: KnowledgeBaseConfig): DocEntry[] {
  const docs: DocEntry[] = [];

  try {
    const businessPolicies = (config?.businessPolicies ||
      {}) as Partial<BusinessPolicies>;
    const faqs = Array.isArray(config?.faqs) ? (config.faqs as FAQ[]) : [];

    // FAQs → one doc per Q/A
    for (const faq of faqs) {
      if (!faq) continue;
      const id = `faq_${faq.id ?? "unknown"}`;
      const text = `${faq.question ?? ""}\n\n${faq.answer ?? ""}`.trim();
      if (text) docs.push({ name: "faq", id, text });
    }

    // Business policies → flatten key/value
    Object.entries(businessPolicies).forEach(([key, val]) => {
      if (val == null || val === "") return; // Skip empty values
      docs.push({
        name: "policies",
        id: `business_policies_${key}`,
        text: String(val),
      });
    });
  } catch (error) {
    console.error("Error building documents:", error);
    // Return empty array if there's an error
    return [];
  }

  return docs;
}

export async function updateBusinessConfigToVector(
  businessId: string,
  config: KnowledgeBaseConfig
): Promise<ApiResponseType<string>> {
  const logger = new Logger("updateBusinessConfigToVector");

  logger.info("Starting business config update", {
    businessId,
    configKeys: Object.keys(config),
  });

  // Validate environment variables
  if (
    !process.env.COHERE_KEY ||
    !process.env.UPSTASH_VECTOR_REST_URL ||
    !process.env.UPSTASH_VECTOR_REST_TOKEN
  ) {
    const error =
      "Missing required environment variables for embeddings or vector index.";
    logger.error(error, {
      hasCohereKey: !!process.env.COHERE_KEY,
      hasUpstashUrl: !!process.env.UPSTASH_VECTOR_REST_URL,
      hasUpstashToken: !!process.env.UPSTASH_VECTOR_REST_TOKEN,
    });
    return ApiResponse.error(error);
  }

  // Validate businessId
  const bId = Number(businessId);
  if (!Number.isFinite(bId) || bId <= 0) {
    const error = `Invalid businessId: ${businessId}`;
    logger.error(error, { businessId, parsedId: bId });
    return ApiResponse.error(error);
  }

  logger.info("Environment validation passed", { businessId: bId });

  // Validate config structure
  if (!config || typeof config !== "object") {
    const error = "Invalid config: config must be an object";
    logger.error(error, { config });
    return ApiResponse.error(error);
  }

  // Check if config has at least some content to process
  const hasContent =
    (Array.isArray(config.faqs) && config.faqs.length > 0) ||
    (config.businessDetails &&
      Object.keys(config.businessDetails).some(
        (key) => config.businessDetails?.[key as keyof BusinessDetails]
      )) ||
    (config.businessPolicies &&
      Object.keys(config.businessPolicies || {}).some(
        (key) => (config.businessPolicies || {})[key as keyof BusinessPolicies]
      ));

  if (!hasContent) {
    const error =
      "Config has no processable content (empty FAQs, business details, and policies)";
    logger.warn(error, { config });
    return ApiResponse.error(error);
  }

  // 1) Remove old vectors for this business
  try {
    logger.info("Attempting to delete old vectors", { businessId: bId });

    // Upstash Vector JS supports delete with a filter
    // Align filter syntax with existing queries (no quotes around value)
    const deleteResult = await (index as any).delete({
      filter: `type="${BUSINESS_INFO_TYPE}"`,
    });
    logger.info("Successfully deleted old vectors", { deleteResult });
  } catch (e) {
    logger.warn("Failed to delete previous vectors", {
      error: e,
      businessId: bId,
    });
    // Continue with the process even if deletion fails
  }

  // 2) Build raw docs from config fields
  logger.info("Building documents from config", {
    hasFaqs: Array.isArray(config?.faqs),
    faqCount: Array.isArray(config?.faqs) ? config.faqs.length : 0,
    hasBusinessDetails: !!config?.businessDetails,
    hasBusinessPolicies: !!config?.businessPolicies,
  });

  const docs = buildDocs(config);
  logger.info("Documents built successfully", {
    docCount: docs.length,
    docTypes: docs.map((d) => d.name),
  });

  if (docs.length === 0) {
    logger.warn("No content to index for this configuration", { config });
    return ApiResponse.success("No content to index for this configuration.");
  }

  // 3) Chunk each doc and embed
  logger.info("Starting text chunking and embedding process", {
    docCount: docs.length,
  });

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1200,
    chunkOverlap: 150,
  });
  const vectors: Array<{ id: string; vector: number[]; metadata: any }> = [];

  for (const doc of docs) {
    try {
      logger.debug("Processing document", {
        docId: doc.id,
        docName: doc.name,
        textLength: doc.text.length,
      });

      const chunks = await splitter.splitText(doc.text);
      if (chunks.length === 0) {
        logger.warn("No chunks produced for document", {
          docId: doc.id,
          docName: doc.name,
        });
        continue;
      }

      logger.debug("Text split into chunks", {
        docId: doc.id,
        chunkCount: chunks.length,
      });

      const embeddings = await embedTexts(chunks, "search_document");
      logger.debug("Embeddings generated", {
        docId: doc.id,
        embeddingCount: embeddings.length,
      });

      embeddings.forEach((vector, idx) => {
        if (typeof chunks[idx] === "object" && chunks[idx] !== null) {
          chunks[idx] = JSON.stringify(chunks[idx]);
        }
        vectors.push({
          id: `${bId}-${doc.id}-${idx}`,
          vector,
          metadata: {
            business_id: bId,
            type: doc.name,
            text: chunks[idx],
          },
        });
      });
    } catch (error) {
      logger.error("Failed to process document", {
        docId: doc.id,
        docName: doc.name,
        error,
      });
      // Continue with other documents
    }
  }

  logger.info("Text processing completed", { totalVectors: vectors.length });

  if (vectors.length === 0) {
    logger.warn("No vectors produced; nothing to index", { businessId: bId });
    return ApiResponse.success("No chunks produced; nothing to index.");
  }

  // 4) Bulk upsert to Upstash Vector
  try {
    logger.info("Starting vector upsert", {
      vectorCount: vectors.length,
      businessId: bId,
    });

    const upsertResult = await index.upsert(vectors as any);
    logger.info("Vector upsert completed successfully", {
      upsertResult,
      businessId: bId,
    });

    return ApiResponse.success(
      `Indexed ${vectors.length} chunks for business ${bId}.`
    );
  } catch (e: any) {
    const errorMessage = `Upstash upsert failed: ${e?.message || e}`;
    logger.error(errorMessage, {
      error: e,
      businessId: bId,
      vectorCount: vectors.length,
    });
    return ApiResponse.error(errorMessage);
  }
}

export async function updateCopilotConfigToDB(
  businessId: string,
  config: AgentConfig
): Promise<ApiResponseType<string>> {
  const logger = new Logger("updateCopilotConfigToDB");
  logger.info("Starting copilot config update", {
    businessId,
    configKeys: Object.keys(config),
  });

  const bId = Number(businessId);
  if (!Number.isFinite(bId) || bId <= 0) {
    const error = `Invalid businessId: ${businessId}`;
    logger.error(error, { businessId, parsedId: bId });
    return ApiResponse.error(error);
  }

  try {
    const newCopilotConfig = {
      business_id: bId,
      personalities: config.personality || null,
      rules: config.rules || null,
      copilot_name: config.copilotName || null,
      greeting_style: config.greetingStyle || null,
      closing_style: config.closingStyle || null,
      cultural_context: config.culturalContext || null,
      language_preference: config.languagePreference || null,
      use_emojis: config.useEmojis || null,
    };

    logger.info("Attempting to upsert copilot config", {
      businessId: bId,
      config: newCopilotConfig,
    });

    const insert_resp = await PrivateSupabaseClient.from(
      "copilot_config"
    ).upsert(newCopilotConfig, {
      onConflict: "business_id",
      ignoreDuplicates: false,
    });

    logger.info("Copilot config upsert response", {
      response: insert_resp,
      hasError: !!insert_resp.error,
    });

    if (insert_resp.error) {
      const errorMsg =
        insert_resp.error.message ||
        insert_resp.error.details ||
        insert_resp.error.hint ||
        "Unknown database error";
      logger.error("Failed to upsert copilot config", {
        error: insert_resp.error,
        errorObject: JSON.stringify(insert_resp.error),
        businessId: bId,
        config: newCopilotConfig,
      });
      return ApiResponse.error(`Copilot config upsert failed: ${errorMsg}`);
    }

    logger.info("Copilot config updated successfully", {
      businessId: bId,
    });

    return ApiResponse.success("Copilot config updated successfully.");
  } catch (error: any) {
    logger.error("Failed to update copilot config", {
      error: error.message || error,
      errorStack: error.stack,
      businessId: bId,
    });
    return ApiResponse.error(`Unexpected error: ${error.message || error}`);
  }
}

export async function updateBusinessDetailsToDB(
  businessId: string,
  config: KnowledgeBaseConfig
): Promise<ApiResponseType<string>> {
  const logger = new Logger("updateBusinessDetailsToDB");
  logger.info("Starting business details update", {
    businessId,
    configKeys: Object.keys(config),
  });

  const bId = Number(businessId);
  if (!Number.isFinite(bId) || bId <= 0) {
    const error = `Invalid businessId: ${businessId}`;
    logger.error(error, { businessId, parsedId: bId });
    return ApiResponse.error(error);
  }

  try {
    const newBusinessDetails = {
      name: config.businessDetails?.name,
      identity: config.businessDetails?.identity,
      policies: config.businessPolicies,
      faq: config.faqs,
      business_id: bId,
      phone_number: config.businessDetails?.phone,
      email: config.businessDetails?.email,
      work_hours: config.businessDetails?.workHours
        ? JSON.stringify(config.businessDetails.workHours)
        : null,
    };


    logger.info("Attempting to insert business details", {
      newBusinessDetails,
    });

    const insert_resp = await PrivateSupabaseClient.from(
      "business_details"
    ).upsert(newBusinessDetails, {
      onConflict: "business_id",
      ignoreDuplicates: false,
    });
    if (insert_resp.error) {
      const errorMsg =
        insert_resp.error.message ||
        insert_resp.error.details ||
        insert_resp.error.hint ||
        "Unknown database error";
      logger.error("Failed to insert new business details", {
        error: insert_resp.error,
        businessId: bId,
        details: newBusinessDetails,
      });
      return ApiResponse.error(`Database insert failed: ${errorMsg}`);
    }

    logger.info("New business details inserted successfully", {
      businessId: bId,
    });

    return ApiResponse.success("Business details updated successfully.");
  } catch (error: any) {
    logger.error("Failed to update business details", {
      error: error.message || error,
      errorStack: error.stack,
      businessId: bId,
    });
    return ApiResponse.error(`Unexpected error: ${error.message || error}`);
  }
}
