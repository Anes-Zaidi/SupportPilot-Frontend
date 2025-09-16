"use server"

import { PublicSupabaseClient } from "@/app/lib/supabase";

export async function handleGoogleSignup( setLoading: (loading: boolean) => void ) {
    setLoading(true);
    const { error } = await PublicSupabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/?new-signup=true`,
      },
    });
    if (error) {
      alert(error.message);
      setLoading(false);
    }
  };