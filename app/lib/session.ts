import { PublicSupabaseClient } from "./supabase";
import { type Session, type User } from "@supabase/supabase-js";

export async function getSession(): Promise<Session | null> {
  const {
    data: { session },
  } = await PublicSupabaseClient.auth.getSession();
  return session;
}

export async function getCurrentSupabaseUser(
  client = PublicSupabaseClient
): Promise<User | null> {
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
}
