import { PublicSupabaseClient } from "./supabase";
import type { Session, User } from "@supabase/supabase-js";

export async function getSession(): Promise<Session | null> {
    const { data: { session } } = await PublicSupabaseClient.auth.getSession();
    return session;
}

export async function getCurrentSupabaseUser(): Promise<User | null> {
    const { data, error } = await PublicSupabaseClient.auth.getUser();
    if (error || !data.user) return null;
    return data.user;
}