import type { Database } from "@/app/lib/database.types"; 


export type ActionType = Database["public"]["Enums"]["actiontype"]; 

export interface WebhookConfig {
  method: "GET" | "POST" | "PUT" | "DELETE";
  url: string;
  headers: Record<string, string>;
}

export interface ActionInput {
  name: string;
  type: "string" | "number" | "boolean";
  description: string;
  required: boolean;
}

export interface CopilotActionRow {
  id: number;
  name: string;
  description: string;
  action_type: ActionType;
  configuration: WebhookConfig | any;
  inputs: ActionInput[];
  created_at: string;
  state: "Active" | "Unacticve" | "Error";
}

export type ActionExecutionStatus = "pending" | "running" | "success" | "failed" | "timeout";

export interface ActionExecution {
  id?: number; 
  action_id: number; 
  copilot_id?: number; 
  workspace_id?: number; 
  conversation_id?: number; 
  request_id?: string; 
  
  status: ActionExecutionStatus;
  success: boolean;
  
  request_url?: string;
  request_method?: string;
  request_headers?: Record<string, string>;
  request_body?: Record<string, unknown> | string;
  request_params?: Record<string, string>;
  
  status_code?: number;
  response_data?: Record<string, unknown> | string;
  response_headers?: Record<string, string>;
  
  error_message?: string;
  error_type?: string;
  
  execution_time_ms?: number;
  started_at?: string;
  completed_at?: string;
  
  executed_at: string; 
  retry_count?: number;
  retry_after?: string; 
}

export type ActionExecutionPayload = {
  action_id: number;
  action_type: string;
  configuration: Record<string, unknown>;
  test_inputs?: Record<string, unknown>;
  inputs: Record<string, unknown>; 
  context?: {
    copilot_id?: number;
    workspace_id?: number;
    conversation_id?: number;
    request_id?: string;
  };
}