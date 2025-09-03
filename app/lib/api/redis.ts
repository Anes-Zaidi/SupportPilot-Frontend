import { Redis } from "@upstash/redis";
import { Product, ProductVariant } from "../types/products.types";

const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

export async function load_product_to_redis(product_data: Product) {
    const product = await redis.set(`product:${product_data.id}`, JSON.stringify(product_data));
    return product;
}




