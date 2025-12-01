import type { User as SupabaseUser } from "@supabase/supabase-js";
import type { Database } from "../database.types";

export type User = SupabaseUser;


export type ChannelType = Database["public"]["Enums"]["ChannelType"];
export type ChannelStatus = Database["public"]["Enums"]["ChannelStatus"];

export interface ActionResult {
    success : boolean
    message ?: string
    content ?: any
} 

export type EmbeddedDocumentType = "product" | "service" | "identity"| "policies"| "details" 

export interface EmbeddedDocumentMetadata {
  copilot_id : number
  workspace_id : number
  type : EmbeddedDocumentType 
}

export type FacebookPage = {
  id: string;
  name: string;
  picture?: string;
  access_token: string;
};

export type InstagramAccount = {
  id: string;
  name: string;
  picture?: string;
  access_token: string;
};

export type ChannelRow = {
  business_id: string;
  copilot_id: string;
  type: string;
  token: string;
  token_expires_at: string;
  external_id: string;
  status: string;
  name: string;
  user_id: string;
  metadata?: Record<string, any>;
};


export interface FacebookIntegrationResponse {
  success: boolean;
  pages?: FacebookPage[];
  error?: string;
}

export interface InstagramIntegrationResponse {
  success: boolean;
  accounts?: InstagramAccount[];
  error?: string;
}




