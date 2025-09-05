import { PublicSupabaseClient } from "./supabase";
import { createClient, type Session, type User } from "@supabase/supabase-js";
import { config } from "../core";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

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
