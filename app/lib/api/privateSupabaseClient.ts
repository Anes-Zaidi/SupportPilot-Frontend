/**
 * This file is used to create a private supabase client that can surpass all the row level security policies
 * Wanrning : Never import this file in a client component
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceRoleKey = process.env.SP_SERVICE_ROLE_KEY!;


export const PrivateSupabaseClient = createClient(supabaseUrl, supabaseServiceRoleKey);