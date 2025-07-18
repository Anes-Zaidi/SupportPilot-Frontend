import type { User as SupabaseUser } from "@supabase/supabase-js";
import type { Business } from "./api";

export type User = SupabaseUser;

export interface KpiData {
  messages: number;
  orders: number;
  channels: number;
}

export interface ChartDataPoint {
  date: string;
  messages: number;
  orders: number;
  conversions: number;
}

export interface CreateBusinessRequest {
  name: string;
  user_id: string;
}

export interface CreateBusinessResponse {
  success: boolean;
  business?: Business;
  error?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface FacebookPage {
  id: string;
  name: string;
  access_token: string;
  category: string;
}

export interface FacebookIntegrationResponse {
  success: boolean;
  pages?: FacebookPage[];
  error?: string;
}
