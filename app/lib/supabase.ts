import { createClient } from "@supabase/supabase-js";
import { config } from "../core/config";

const supabaseUrl = config.SUPABASE_URL!;
const supabaseAnonKey = config.SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(`Supabase URL and Anon Key must be defined`);
}
export const PublicSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);
