/**
 * Core configuration management for the frontend application.
 * This module handles environment variables and configuration settings.
 */

interface Config {
  // Frontend Configuration
  BASE_URL: string;

  // API Configuration
  API_BASE_URL: string;
  BACKEND_URL: string;

  // Supabase Configuration
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  SUPABASE_ROLE_KEY: string;

  // Upstash Configuration
  UPSTASH_REDIS_REST_URL: string;
  UPSTASH_REDIS_REST_TOKEN: string;

  // Encryption Configuration
  ENCRYPTION_KEY: string;
  ALGORITHM: string;

  // Environment
  NODE_ENV: string;
  IS_DEVELOPMENT: boolean;
  IS_PRODUCTION: boolean;

  // App Configuration
  APP_NAME: string;
  APP_VERSION: string;
  COMPANY_NAME: string;

  // API Timeouts
  API_TIMEOUT: number;
  MAX_RETRIES: number;

  // Cache Configuration
  CACHE_TTL_DEFAULT: number;
  CACHE_TTL_SHORT: number;
  CACHE_TTL_LONG: number;

  // Specific cache TTLs for different operations
  CACHE_TTL_PRODUCTS_LIST: number;
  CACHE_TTL_PRODUCT_SEARCH: number;
  CACHE_TTL_PRODUCT_DETAIL: number;
  CACHE_TTL_INTEGRATIONS: number;
  CACHE_TTL_SEARCH_HISTORY: number;
  CACHE_TTL_INVENTORY: number;

  // UI Configuration
  TOAST_DURATION: number;
  DEBOUNCE_DELAY: number;

  // Pagination
  DEFAULT_PAGE_SIZE: number;
  MAX_PAGE_SIZE: number;

  // Vector Database
  GLOBAL_TOP_K: number;

  ACTIONS_AUTH_TOKEN : string;

  // E-commerce platforms that are mutually exclusive
  ECOMMERCE_PLATFORMS: string[];

  // Cohere Configuration
  COHERE_KEY: string;

  // Upstash Vector Configuration
  UPSTASH_VECTOR_REST_URL: string;
  UPSTASH_VECTOR_REST_TOKEN: string;

  // Affiliate Configuration
  AFFILIATE_COOKIE_NAME: string;
  AFFILIATE_COOKIE_MAX_AGE: number;

  // Client URL
  CLIENT_URL: string;

  // Resend Configuration
  RESEND_API_KEY: string;

  // Salt for encryption
  SALT: string;

  // discord community url
  DISCORD_COMMUNITY_URL: string;

  // Webhook URL
  MESSAGING_WEBHOOK_URL: string;

  // SupportPilot Secret Key
  SUPPORTPILOT_SECRET_KEY: string;  


  // API URL for messaging
   MESSAGING_API_URL: string; 

  // EcomCopilot API Token
  COPILOT_ANON_KEY: string;

  // Maximum storage for uploaded files
  MAX_FILE_UPLOAD_STORAGE_MB: number;

  ENCRYPTION_AUTH_TOKEN : string
}

class ConfigManager {
  private static instance: ConfigManager;
  private config: Config; 

  private constructor() {
    this.config = this.loadConfig();
    // this.validateConfig();
  }

  public static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  private loadConfig(): Config {
    const nodeEnv = process.env.NODE_ENV || "development";

    return {  
      // Frontend Configuration
      BASE_URL: process.env.NEXT_PUBLIC_FRONT_END_URL!,
 
      CLIENT_URL: process.env.NEXT_PUBLIC_FRONT_END_URL!, // for backward compatibility

      MESSAGING_API_URL : process.env.NEXT_PUBLIC_MESSAGING_API_URL!,

      SUPPORTPILOT_SECRET_KEY : process.env.SUPPORTPILOT_SECRET_KEY!,


      // API Configuration
      API_BASE_URL:
        process.env.NEXT_PUBLIC_API_URL || "https://supportpilot.cc",
      BACKEND_URL:
        process.env.NEXT_PUBLIC_BACKEND_URL!,
        
      // Webhook URL
      MESSAGING_WEBHOOK_URL: process.env.NEXT_PUBLIC_MESSAGING_WEBHOOK_URL!,

      // Supabase Configuration
      SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_KEY || '',
      SUPABASE_ROLE_KEY: process.env.SUPABASE_ROLE_KEY || '',

      // Upstash Configuration
      UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL || "",
      UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN || "",

      // Encryption Configuration
      ENCRYPTION_KEY: process.env.ENCRYPTION_KEY || "",
      ALGORITHM: process.env.ALGORITHM || "aes-256-gcm",

      // Environment
      NODE_ENV: nodeEnv,
      IS_DEVELOPMENT: nodeEnv === "development",
      IS_PRODUCTION: nodeEnv === "production",

      // App Configuration
      APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || 'SupportPilot',
      APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
      COMPANY_NAME: process.env.NEXT_PUBLIC_COMPANY_NAME || 'SupportPilot',
      
      // API Timeouts (in milliseconds)
      API_TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || "30000"),
      MAX_RETRIES: parseInt(process.env.NEXT_PUBLIC_MAX_RETRIES || "3"),

      // Cache Configuration (in seconds)
      CACHE_TTL_DEFAULT: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_DEFAULT || "300"
      ), // 5 minutes
      CACHE_TTL_SHORT: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_SHORT || "60"
      ), // 1 minute
      CACHE_TTL_LONG: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_LONG || "3600"
      ), // 1 hour

      // Encryption TOKEN
      ENCRYPTION_AUTH_TOKEN : process.env.ENCRYPTION_AUTH_TOKEN!,

      // Specific cache TTLs for different operations
      CACHE_TTL_PRODUCTS_LIST: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_PRODUCTS_LIST || "3600"
      ), // 1 hour
      CACHE_TTL_PRODUCT_SEARCH: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_PRODUCT_SEARCH || "1800"
      ), // 30 minutes
      CACHE_TTL_PRODUCT_DETAIL: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_PRODUCT_DETAIL || "7200"
      ), // 2 hours
      CACHE_TTL_INTEGRATIONS: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_INTEGRATIONS || "1800"
      ), // 30 minutes
      CACHE_TTL_SEARCH_HISTORY: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_SEARCH_HISTORY || "86400"
      ), // 24 hours
      CACHE_TTL_INVENTORY: parseInt(
        process.env.NEXT_PUBLIC_CACHE_TTL_INVENTORY || "300"
      ), // 5 minutes

      // UI Configuration (in milliseconds)
      TOAST_DURATION: parseInt(
        process.env.NEXT_PUBLIC_TOAST_DURATION || "5000"
      ),
      DEBOUNCE_DELAY: parseInt(process.env.NEXT_PUBLIC_DEBOUNCE_DELAY || "300"),

      // Pagination
      DEFAULT_PAGE_SIZE: parseInt(
        process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE || "20"
      ),
      MAX_PAGE_SIZE: parseInt(process.env.NEXT_PUBLIC_MAX_PAGE_SIZE || "100"),

      // Vector Database
      GLOBAL_TOP_K: parseInt(process.env.NEXT_PUBLIC_GLOBAL_TOP_K || "5"),

      // E-commerce platforms that are mutually exclusive
      ECOMMERCE_PLATFORMS: ["shopify", "woocommerce", "youcan"], // Removed 'square' to fix enum error

      // Cohere Configuration
      COHERE_KEY: process.env.COHERE_KEY || "",

      // Upstash Vector Configuration
      UPSTASH_VECTOR_REST_URL: process.env.UPSTASH_VECTOR_REST_URL || "",
      UPSTASH_VECTOR_REST_TOKEN: process.env.UPSTASH_VECTOR_REST_TOKEN || "",

      // Affiliate Configuration
      AFFILIATE_COOKIE_NAME:
        process.env.NEXT_PUBLIC_AFFILIATE_COOKIE_NAME || "affiliateId",
      AFFILIATE_COOKIE_MAX_AGE: parseInt(
        process.env.NEXT_PUBLIC_AFFILIATE_COOKIE_MAX_AGE || "86400"
      ), // 1 day in seconds

      // Resend Configuration
      RESEND_API_KEY: process.env.RESEND_API_KEY || "",

      // Action auth token
      ACTIONS_AUTH_TOKEN : process.env.ACTIONS_AUTH_TOKEN!,

      // Salt for encryption
      SALT: process.env.SALT || "copilot_salt_99",

      // discord community url
      DISCORD_COMMUNITY_URL: "https://discord.gg/rBtTtgXQv2",

      // EcomCopilot API KEY
      COPILOT_ANON_KEY: process.env.NEXT_PUBLIC_COPILOT_ANON_KEY || "",

      // Maximum storage for uploaded files
      MAX_FILE_UPLOAD_STORAGE_MB: parseFloat(process.env.MAX_FILE_UPLOAD_STORAGE! || "2"),

    };
  }

  // private validateConfig(): void {
  //   const requiredFields: (keyof Config)[] = [
  //     'SUPABASE_URL',
  //     'SUPABASE_ANON_KEY',
  //     'SUPABASE_ROLE_KEY',
  //   ];

  //   const missingFields = requiredFields.filter((field) => !this.config[field]);

  //   if (missingFields.length > 0) {
  //     throw new Error(
  //       `Missing required environment variables: ${missingFields.join(", ")}`
  //     );
  //   }

  //   if (missingFields.length > 0 && this.config.IS_DEVELOPMENT) {
  //     console.warn(
  //       `Missing environment variables: ${missingFields.join(", ")}`
  //     );
  //   }
  // }

  public get(): Config {
    return this.config;
  }

  public getApiUrl(path: string = ""): string {
    const baseUrl = this.config.API_BASE_URL.replace(/\/$/, "");
    const cleanPath = path.replace(/^\//, "");
    return cleanPath ? `${baseUrl}/${cleanPath}` : baseUrl;
  }

  public isDevelopment(): boolean {
    return this.config.IS_DEVELOPMENT;
  }

  public isProduction(): boolean {
    return this.config.IS_PRODUCTION;
  }

  // Helper method to safely get environment variables with fallback
  public static getEnv(key: string, fallback: string = ""): string {
    return process.env[key] || fallback;
  }

  // Helper method to get boolean environment variables
  public static getEnvBool(key: string, fallback: boolean = false): boolean {
    const value = process.env[key]?.toLowerCase();
    if (value === undefined) return fallback;
    return value === "true" || value === "1" || value === "yes";
  }

  // Helper method to get numeric environment variables
  public static getEnvNumber(key: string, fallback: number = 0): number {
    const value = process.env[key];
    if (value === undefined) return fallback;
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? fallback : parsed;
  }
}

// Export singleton instance
export const config = ConfigManager.getInstance().get();
export const configManager = ConfigManager.getInstance();

// Export individual config values for convenience
export const {
  ENCRYPTION_AUTH_TOKEN,
  BASE_URL,
  API_BASE_URL,
  BACKEND_URL,
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_ROLE_KEY,
  ENCRYPTION_KEY,
  ALGORITHM,
  NODE_ENV,
  ACTIONS_AUTH_TOKEN,
  IS_DEVELOPMENT,
  IS_PRODUCTION,
  APP_NAME,
  APP_VERSION,
  COMPANY_NAME,
  API_TIMEOUT,
  MAX_RETRIES,
  CACHE_TTL_DEFAULT,
  CACHE_TTL_SHORT,
  CACHE_TTL_LONG,
  CACHE_TTL_PRODUCTS_LIST,
  CACHE_TTL_PRODUCT_SEARCH,
  CACHE_TTL_PRODUCT_DETAIL,
  CACHE_TTL_INTEGRATIONS,
  CACHE_TTL_SEARCH_HISTORY,
  CACHE_TTL_INVENTORY,
  TOAST_DURATION,
  DEBOUNCE_DELAY,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  GLOBAL_TOP_K,
  ECOMMERCE_PLATFORMS,
  COHERE_KEY,
  UPSTASH_VECTOR_REST_URL,
  UPSTASH_VECTOR_REST_TOKEN,
  AFFILIATE_COOKIE_NAME,
  AFFILIATE_COOKIE_MAX_AGE,
  CLIENT_URL,
  RESEND_API_KEY,
  SALT,
  DISCORD_COMMUNITY_URL,
  COPILOT_ANON_KEY,
} = config;

export default config;
