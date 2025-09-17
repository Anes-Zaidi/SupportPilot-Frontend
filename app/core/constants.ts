/**
 * Client-safe constants that can be imported by client components
 * These don't trigger server-side environment variable validation
 */

export const COMPANY_NAME = "AceKya AI";

// Business metrics and display constants
export const BUSINESSES_WAITING = "2,500";
export const TRUSTED_BY_BUSINESSES = "500";
export const RESPONSE_TIME_DISPLAY = "< 1 second";
export const ALWAYS_AVAILABLE = "24/7";
export const SERVICE_IMPROVEMENT = "87%";

export const CLIENT_CONFIG = {
  COMPANY_NAME: "AceKya AI",
  SUPPORT_EMAIL: "support@acekya.ai",
  WEBSITE_URL: "https://acekya.ai",
} as const;