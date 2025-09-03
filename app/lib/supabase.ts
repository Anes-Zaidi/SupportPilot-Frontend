import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(`Supabase URL and Anon Key must be defined`);
}

export const PublicSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);