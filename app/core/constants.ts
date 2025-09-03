/**
 * Application-wide constants for business metrics and key values.
 * These values are used across multiple components to maintain consistency.
 */

export const BUSINESS_METRICS = {
  // Business waiting count for waitlist
  BUSINESSES_WAITING: 1500,
  
  // Number of businesses that trust the platform
  TRUSTED_BY_BUSINESSES: 500,
  
  // Average response time in seconds
  AVERAGE_RESPONSE_TIME: 0.5,
  
  // Response time display format
  RESPONSE_TIME_DISPLAY: "0.5s",
  
  // Always available indicator
  ALWAYS_AVAILABLE: "24/7",
  
  // Service improvement multiplier
  SERVICE_IMPROVEMENT: "10x"
} as const;

export const DISPLAY_LABELS = {
  BUSINESSES_WAITING: "Businesses Waiting",
  TRUSTED_BY: "Trusted by",
  RESPONSE_TIME: "Average Response Time",
  ALWAYS_AVAILABLE: "Always Available",
  FASTER_SERVICE: "Faster Customer Service"
} as const;

// Export individual values for convenience
export const {
  BUSINESSES_WAITING,
  TRUSTED_BY_BUSINESSES,
  AVERAGE_RESPONSE_TIME,
  RESPONSE_TIME_DISPLAY,
  ALWAYS_AVAILABLE,
  SERVICE_IMPROVEMENT
} = BUSINESS_METRICS;

export const {
  BUSINESSES_WAITING: BUSINESSES_WAITING_LABEL,
  TRUSTED_BY: TRUSTED_BY_LABEL,
  RESPONSE_TIME: RESPONSE_TIME_LABEL,
  ALWAYS_AVAILABLE: ALWAYS_AVAILABLE_LABEL,
  FASTER_SERVICE: FASTER_SERVICE_LABEL
} = DISPLAY_LABELS;
