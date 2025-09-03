import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceRoleKey = process.env.SP_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error(`Supabase URL and Service Role Key must be defined ${supabaseUrl} ${supabaseServiceRoleKey}`);
}

export const PrivateSupabaseClient = createClient(supabaseUrl, supabaseServiceRoleKey);