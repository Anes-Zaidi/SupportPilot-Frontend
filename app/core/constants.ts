/**
 * Client-safe constants that can be imported by client components
 * These don't trigger server-side environment variable validation
 */

export const COMPANY_NAME = "EcomCopilot";

// Business metrics and display constants
export const BUSINESSES_WAITING = "10";
export const TRUSTED_BY_BUSINESSES = "500";
export const RESPONSE_TIME_DISPLAY = "< 3 seconds";
export const ALWAYS_AVAILABLE = "24/7";
export const SERVICE_IMPROVEMENT = "87%";

export const CLIENT_CONFIG = {
  COMPANY_NAME: "EcomCopilot",
  SUPPORT_EMAIL: "support@ecomcopilot.net",
  WEBSITE_URL: "https://ecomcopilot.net",
} as const;