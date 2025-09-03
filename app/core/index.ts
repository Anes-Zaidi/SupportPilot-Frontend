/**
 * Core module exports
 * Provides centralized access to config and logging utilities
 */

export { config, configManager, IS_DEVELOPMENT, IS_PRODUCTION, API_BASE_URL, BACKEND_URL, ENCRYPTION_KEY, ALGORITHM } from './config';
export { logger, getLogger, LogLevel, logApiRequest, logApiResponse, logComponentLifecycle } from './logger';

// Re-export default instances
export { default as defaultConfig } from './config';
export { default as defaultLogger } from './logger';
