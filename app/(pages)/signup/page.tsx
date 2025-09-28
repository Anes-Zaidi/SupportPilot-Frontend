"use client";
import React, { useState } from "react";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FaGoogle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import AceKyaLogo from "@/components/AceKyaLogo";
import { config } from "@/app/core/config";

export default function SignupPage() {
  const { t } = useTranslation('auth');
  const [loading, setLoading] = useState(false);

  const handleGoogleSignup = async () => {
    setLoading(true);
    
    // Use window.location.origin for production-safe redirect
    const redirectUrl = typeof window !== 'undefined' 
      ? `${window.location.origin}/` 
      : config.CLIENT_URL;
      
    const { error } = await PublicSupabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: redirectUrl,
      },
    });
    if (error) {
      alert(error.message); 
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding & Testimonial */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-950 flex-col justify-between p-12">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <AceKyaLogo variant="dark"/>
        </div>

        {/* Testimonial */}
        <div className="max-w-md">
          <blockquote className="text-blue-400 text-lg leading-relaxed">
            "Building my personal AI-Copilot has saved me countless hours of work and helped me deliver exceptional customer service to my clients faster than ever before."
          </blockquote>
          <footer className="text-slate-400 mt-4">
            — Anes Nasrallah ZAIDI
          </footer>
        </div>
      </div>

      {/* Right Panel - Authentication Form */}
      <div className="w-full lg:w-1/2 bg-slate-900 flex flex-col justify-center p-8 lg:p-12">

        <div className="max-w-md mx-auto w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">Welcome to EcomCopilot</h1>
            <p className="text-slate-400 mt-2">
              Sign up to start building your personal AI-Copilot 
            </p>
          </div>

          {/* Main Card */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl text-center text-white">Create an account</CardTitle>
              <CardDescription className="text-center text-slate-400">
                Continue with google below to create your account or sign up 
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Google Sign In Button */}
              <Button
                variant="outline"
                className="w-full bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
                onClick={handleGoogleSignup}
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Connecting...</span>
                  </div>
                ) : (
                  <>
                    <FaGoogle className="mr-2 h-4 w-4" />
                    Continue with Google
                  </>
                )}
              </Button>

            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center text-sm text-slate-400">
            By clicking continue, you agree to our{" "}
            <a href="/terms" className="underline underline-offset-4 hover:text-blue-400">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="underline underline-offset-4 hover:text-blue-400">
              Privacy Policy
            </a>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
