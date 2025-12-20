import type { ActionInput } from "./local_types";

/**
 * Generate dummy test payload based on action inputs
 */
export function generateDummyPayload(
  inputs: ActionInput[]
): Record<string, unknown> {
  const payload: Record<string, unknown> = {};

  for (const input of inputs) {
    const key = input.name;

    switch (input.type) {
      case "string":
        if (key.toLowerCase().includes("email")) {
          payload[key] = "example@acme.com";
        } else {
          payload[key] = `test_${key}`;
        }
        break;
      case "number":
        payload[key] = 123;
        break;
      case "boolean":
        payload[key] = true;
        break;
      default:
        payload[key] = `test_${key}`;
    }
  }

  return payload;
}

/**
 * Format execution time for display
 */
export function formatExecutionTime(ms: number): string {
  if (ms < 1000) {
    return `${Math.round(ms)}ms`;
  }
  return `${(ms / 1000).toFixed(2)}s`;
}


export function getStatusColor(statusCode: number): string {
  if (statusCode >= 200 && statusCode < 300) return "text-green-600";
  if (statusCode >= 400 && statusCode < 500) return "text-orange-600";
  if (statusCode >= 500) return "text-red-600";
  return "text-gray-600";
}

/**
 * Get state badge color
 */
export function getStateBadgeColor(state: string): {
  bg: string;
  text: string;
  icon: string;
} {
  switch (state.toLowerCase()) {
    case "active":
      return { bg: "bg-green-100", text: "text-green-800", icon: "🟢" };
    case "error":
      return { bg: "bg-red-100", text: "text-red-800", icon: "🔴" };
    case "unacticve":
      return { bg: "bg-gray-100", text: "text-gray-800", icon: "⚫" };
    default:
      return { bg: "bg-gray-100", text: "text-gray-600", icon: "⚪" };
  }
}
