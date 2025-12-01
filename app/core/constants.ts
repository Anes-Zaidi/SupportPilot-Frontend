/**
 * Client-safe constants that can be imported by client components
 * These don't trigger server-side environment variable validation
 */

import config from "./config";

export const COMPANY_NAME = config.COMPANY_NAME;

// Business metrics and display constants
export const BUSINESSES_WAITING = "10";
export const TRUSTED_BY_BUSINESSES = "500";
export const RESPONSE_TIME_DISPLAY = "< 3 seconds";
export const ALWAYS_AVAILABLE = "24/7";
export const SERVICE_IMPROVEMENT = "87%";


// Styling consts
export function getStyles(variant : string , className ?: string){
  const containerStyles = variant === 'dark' 
    ? `bg-slate-950/95 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50 shadow-sm ${className}`
    : `bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm ${className}`;
  const titleStyles = variant === 'dark'
    ? "hidden md:flex items-center gap-2 text-slate-400"
    : "hidden md:flex items-center gap-2 text-gray-600";
  const titleTextStyles = variant === 'dark'
    ? "text-sm font-medium text-white"
    : "text-sm font-medium text-gray-900";
  const subtitleStyles = variant === 'dark'
    ? "text-sm text-slate-400"
    : "text-sm text-gray-600";
  const separatorStyles = variant === 'dark'
    ? "w-1 h-1 bg-slate-500 rounded-full"
    : "w-1 h-1 bg-gray-400 rounded-full";
  const backButtonStyles = variant === 'dark'
    ? "inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors hover:bg-slate-800 px-3 py-2 rounded-lg"
    : "inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors hover:bg-blue-50 px-3 py-2 rounded-lg";

  return {
    containerStyles,
    titleStyles,
    titleTextStyles,
    subtitleStyles,
    separatorStyles,
    backButtonStyles
  }
}


export const CLIENT_CONFIG = {
  COMPANY_NAME: config.COMPANY_NAME,
  SUPPORT_EMAIL: "support@ecomcopilot.net",
  WEBSITE_URL: "https://ecomcopilot.net",
} as const;