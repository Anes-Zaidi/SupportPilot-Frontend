import { Index } from "@upstash/vector";
import { Redis } from "@upstash/redis";
import { CohereClient } from "cohere-ai";
import { Product, ProductVariant } from "../types/products.types";
import { getProductById as getProductByIdApi } from "../api";
import { Currency } from "../types/products.types";
import { Variant } from "../types/products.types";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import logger from "@/app/core/logger";

const cohere = new CohereClient({ token: process.env.COHERE_KEY! });


const index = new Index({
    url: process.env.UPSTASH_VECTOR_REST_URL!,
    token: process.env.UPSTASH_VECTOR_REST_TOKEN!,
});

const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const MAX_INLINE_TEXT_LENGTH = 4000; // characters threshold before chunking

export function getFullProductKeyName(productId: number) {
    return `product:full:${productId}`;
}

export function getMinimalProductKeyName(productId: number) {
    return `product:minimal:${productId}`;
}

export function buildProductText(input: Partial<Product> & { product_variants?: ProductVariant[] }) {
    const base = input || {};
    const price = base.price ?? 0;
    const currency = (base.currency as Currency) ?? "DZD";
    const variantsSummary = (base.product_variants || [])
      .map((pv) => {
        const parts = [
          pv.description ? `desc:${pv.description};` : undefined,
          pv.price !== undefined ? `price:${pv.price};` : undefined,
          pv.currency ? `cur:${pv.currency};` : undefined,
          pv.quantity !== undefined ? `qty:${pv.quantity};` : undefined,
          ...((pv.variant_options || []).map((o) => `${o.name}:${o.value};`)),
        ].filter(Boolean);
        return parts.join(" ");
      })
      .join(" | ");

    const text = `\nProduct: ${base.name || ""}\nDescription: ${base.description || ""}\nPrice: ${price} ${currency}\nVariants: ${variantsSummary || "None"}\n`;
    return text;
}

async function embedTexts(texts: string[]): Promise<number[][]> {
    const maxAttempts = 3;
    let lastError: any = null;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const response = await cohere.embed({
                texts,
                model: "embed-multilingual-v3.0",
                inputType: "search_document",
            });
            const embeddings = Array.isArray(response.embeddings)
                ? (response.embeddings as number[][])
                : (response.embeddings as any).float;
            return embeddings as number[][];
        } catch (err) {
            lastError = err;
            const backoffMs = 250 * attempt;
            await new Promise((r) => setTimeout(r, backoffMs));
        }
    }
    throw lastError || new Error("Failed to embed texts");
}


export async function createProductEmbedding(input: Partial<Product> & { product_variants?: ProductVariant[] }) {
    const text = buildProductText(input);
    if (!text || text.trim().length === 0) {
        throw new Error("Cannot create embedding: product text is empty");
    }
    try {
        const [embedding] = await embedTexts([text]);
        return embedding;
    } catch (error) {
        logger.error(`❌ Error creating product embedding:`, error);
        throw new Error(`Error creating product embedding: ${error}`);
    }
}
  

export async function storeProductEmbedding(productId: number, productData: Partial<Product> & { product_variants?: ProductVariant[] }): Promise<boolean> {
    const fullText = buildProductText(productData);

    try {
        // Decide whether to chunk
        if (fullText.length > MAX_INLINE_TEXT_LENGTH) {
            const splitter = new RecursiveCharacterTextSplitter({
                chunkSize: 1200,
                chunkOverlap: 150,
            });
            const chunks: string[] = await splitter.splitText(fullText);

            // Store chunks in Redis under a pointer key
            const chunksKey = `chunks:product:${productId}`;
            const hashEntries: Record<string, string> = {};
            chunks.forEach((chunk: string, i: number) => { hashEntries[`chunk_${i}`] = chunk; });
            await redis.hset(chunksKey, hashEntries);
            await redis.hset(chunksKey, { chunks_count: String(chunks.length) });

            // Embed chunks in batch
            const embeddings = await embedTexts(chunks);

            // Upsert each chunk as a separate vector with a pointer in metadata
            const vectors = embeddings.map((vector, i) => ({
                id: `${productId}::${i}`,
                vector,
                metadata: {
                    type: "product",
                    business_id: productData.business_id,
                    product_id: productId,
                    chunk_index: i,
                    chunks_key: chunksKey,
                },
            }));

            await index.upsert(vectors as any);
            console.log(`✅ Stored ${chunks.length} chunks for product ${productId} with pointer ${chunksKey}`);
            logger.info(`✅ Stored ${chunks.length} chunks for product ${productId} with pointer ${chunksKey}`);
        }

        // Non-chunked: inline metadata with single embedding
        const embedding = await createProductEmbedding(productData);

        const product_quantity = productData.product_variants?.reduce((acc, variant) => acc + variant.quantity, 0);

        const metadata = {
            type: "product",
            product_name: productData.name,
            business_id: productData.business_id,
            product_price: `${productData.price} ${productData.currency}`,
            quantity: product_quantity,
            product_id: productId,
        }

        // Store a minimal product embedding in Upstash Vector
        await index.upsert([
            {
                id: String(productId),
                vector: embedding,
                metadata: metadata,
            },
        ] as any);

        // Cache the minimal product data in Redis
        await redis.set(getMinimalProductKeyName(productId), JSON.stringify(metadata), { ex: 3600 });

        // Cache the full product data in Redis
        await redis.set(getFullProductKeyName(productId), JSON.stringify(productData), { ex: 3600 });

        console.log(`✅ Stored product ${productId} in Upstash Vector`);
        return true;
    } catch (error) {
        logger.error(`❌ Error storing product ${productId} in Upstash Vector:`, error);
        throw new Error(`Error storing product in Upstash Vector: ${error}`);
    }
}

export async function RetrieveProductEmbedding(businessId: number , productQuery: string): Promise<boolean> {
    try{
        const response = await cohere.embed({
            texts: [productQuery],
            model: "embed-multilingual-v3.0",
            inputType : "search_query"
        });
        const embeddings = Array.isArray(response.embeddings)
            ? (response.embeddings as number[][])
            : (response.embeddings as any).float;

        const results = await index.query({
            vector: embeddings[0],
            topK: 5,
            filter: `business_id=${businessId}`,
            includeMetadata: true,
            includeVectors: false,
        });

        logger.info("Product retrieved ----------:", results);
        logger.info(`✅ Restored product from business ${businessId} in Upstash Vector`);
        return true;
    } catch (error) {
        logger.error(`❌ Error restoring product ${businessId} in Upstash Vector:`, error);
        throw new Error(`Error restoring product in Upstash Vector: ${error}`);
    }
}

export async function retrieveProductContentByPointer(chunksKey: string, chunkIndex?: number): Promise<{ content: string; chunksCount: number } | null> {
    try {
        const data = await redis.hgetall<Record<string, string>>(chunksKey);
        if (!data) return null;
        const count = parseInt(data["chunks_count"] || "0", 10);
        if (Number.isNaN(count) || count <= 0) return null;
        if (typeof chunkIndex === "number") {
            const content = data[`chunk_${chunkIndex}`];
            return content ? { content, chunksCount: count } : null;
        }
        // If no index provided, concatenate all chunks
        const chunks: string[] = [];
        for (let i = 0; i < count; i++) {
            const c = data[`chunk_${i}`];
            if (c) chunks.push(c);
        }
        return { content: chunks.join("\n\n"), chunksCount: count };
    } catch (error) {
        logger.error(`❌ Error retrieving content via pointer ${chunksKey}:`, error);
        throw new Error(`Error retrieving content via pointer: ${error}`);
    }
}

export type VectorSearchMatch = {
    id: string;
    score?: number;
    metadata?: any;
};

export async function semanticSearchTopProduct(
    businessId: number,
    productQuery: string
): Promise<VectorSearchMatch | null> {
    const response = await cohere.embed({
        texts: [productQuery],
        model: "embed-multilingual-v3.0",
        inputType: "search_query",
    });
    const embeddings = Array.isArray(response.embeddings)
        ? (response.embeddings as number[][])
        : (response.embeddings as any).float;

    const results: any = await index.query({
        vector: embeddings[0],
        topK: 5,
        filter: `business_id=${businessId}`,
        includeMetadata: true,
        includeVectors: false,
    });

    const matches: any[] = (results && (results.matches || results.vectors || results)) || [];
    const first = Array.isArray(matches) && matches.length > 0 ? matches[0] : null;
    if (!first) return null;
    return {
        id: String(first.id ?? ""),
        score: first.score,
        metadata: first.metadata,
    };
}

export async function getFullProductContentFromMatch(match: VectorSearchMatch): Promise<string | null> {
    if (!match || !match.metadata) return null;
    const md = match.metadata as any;
    if (md.chunks_key) {
        const all = await retrieveProductContentByPointer(md.chunks_key);
        return all?.content ?? null;
    }
    // Fallback reconstruction from inline metadata (non-chunked path)
    const name = md.name || "";
    const description = md.product_description || "";
    const price = md.price || "";
    const category = md.category || "";
    let variantsText = "";
    if (Array.isArray(md.variants)) {
        variantsText = md.variants
            .map((v: any) => {
                const parts: string[] = [];
                if (v.details) parts.push(v.details);
                if (v.variant_description) parts.push(v.variant_description);
                if (v.custom_price) parts.push(v.custom_price);
                return parts.join("; ");
            })
            .join(" | ");
    }
    return `Product: ${name}\nDescription: ${description}\nCategory: ${category}\nPrice: ${price}\nVariants: ${variantsText}`;
}

export async function semanticSearchProducts(
    businessId: number,
    productQuery: string,
    topK: number = 25
): Promise<VectorSearchMatch[]> {
    const response = await cohere.embed({
        texts: [productQuery],
        model: "embed-multilingual-v3.0",
        inputType: "search_query",
    });
    const embeddings = Array.isArray(response.embeddings)
        ? (response.embeddings as number[][])
        : (response.embeddings as any).float;

    const results: any = await index.query({
        vector: embeddings[0],
        topK,
        filter: `business_id=${businessId}`,
        includeMetadata: true,
        includeVectors: false,
    });

    const matches: any[] = (results && (results.matches || results.vectors || results)) || [];
    return matches.map((m) => ({
        id: String(m.id ?? ""),
        score: m.score,
        metadata: m.metadata,
    }));
}

export type HydratedProduct = {
    product: Product | null;
    match: VectorSearchMatch;
};

export async function hydrateMatchesWithProducts(
    matches: VectorSearchMatch[],
    user_id: string
): Promise<HydratedProduct[]> {
    if (!Array.isArray(matches) || matches.length === 0) return [];
    const uniqueByProductId = new Map<number, VectorSearchMatch>();
    for (const m of matches) {
        const pid = Number(m?.metadata?.product_id);
        if (!Number.isFinite(pid)) continue;
        if (!uniqueByProductId.has(pid)) uniqueByProductId.set(pid, m);
    }

    const entries = Array.from(uniqueByProductId.entries());
    const requests = entries.map(([pid, m]) =>
        getProductByIdApi(String(pid), String(m?.metadata?.business_id ?? ""), user_id)
            .then((res) => ({ res, match: m }))
            .catch(() => ({ res: { success: false, data: null }, match: m }))
    );

    const responses = await Promise.all(requests);
    return responses.map(({ res, match }) => ({ product: (res as any).data ?? null, match }));
}
  







