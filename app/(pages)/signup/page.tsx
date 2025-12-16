"use client";
import React, { useState } from "react";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { Button } from "@/components/ui/button";
import { FaGoogle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import AceKyaLogo from "@/components/AceKyaLogo";
import { config } from "@/app/core/config";
import { Loader2, Quote } from "lucide-react";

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
    <div className="min-h-screen flex bg-slate-950 font-sans text-slate-400">
      
      {/* LEFT PANEL - BRANDING & ATMOSPHERE */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12 lg:p-16 border-r border-slate-800">
        
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Content Layer */}
        <div className="relative z-10">
          <AceKyaLogo variant="dark"/>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="relative">
             <Quote className="absolute -top-4 -left-6 text-indigo-500/20 w-12 h-12 rotate-180" />
             <blockquote className="text-2xl font-medium text-white leading-relaxed tracking-tight relative z-10">
               "Building my personal AI-Copilot has saved me countless hours of work and helped me deliver exceptional customer service faster than ever before."
             </blockquote>
          </div>
          <div className="mt-8 flex items-center gap-4">
             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                AN
             </div>
             <div>
                <div className="text-white font-semibold">Anes Nasrallah ZAIDI</div>
                <div className="text-sm text-slate-500">Founder, EcomCopilot</div>
             </div>
          </div>
        </div>
        
        {/* Footer info for left panel */}
        <div className="relative z-10 text-xs text-slate-600 font-mono">
           SYSTEM_READY // v2.0.4
        </div>
      </div>

      {/* RIGHT PANEL - AUTH FORM */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-24 relative">
        
        {/* Mobile Logo */}
        <div className="lg:hidden absolute top-8 left-8">
           <AceKyaLogo variant="dark"/>
        </div>

        <div className="max-w-md mx-auto w-full">
          
          <div className="text-center mb-10">
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3 tracking-tight">
              Create your account
            </h1>
            <p className="text-slate-400 text-lg">
              Start building your autonomous support agent today.
            </p>
          </div>

          {/* Auth Card */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm shadow-xl relative overflow-hidden">
             
             {/* Subtle internal gradient */}
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none" />

             <div className="relative z-10 space-y-6">
                
                <Button
                  variant="outline"
                  className="w-full h-12 bg-white text-slate-900 hover:bg-slate-100 border-transparent font-semibold text-base transition-all duration-200 flex items-center gap-3 relative overflow-hidden group"
                  onClick={handleGoogleSignup}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin text-slate-600" />
                      <span>Connecting Securely...</span>
                    </>
                  ) : (
                    <>
                      <FaGoogle className="h-5 w-5 text-slate-900 group-hover:scale-110 transition-transform" />
                      <span>Continue with Google</span>
                    </>
                  )}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-800" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-slate-900 px-2 text-slate-600">
                      Enterprise Grade Security
                    </span>
                  </div>
                </div>

                <div className="text-center">
                   <p className="text-xs text-slate-500 leading-relaxed">
                     By clicking continue, you agree to our{" "}
                     <a href="/terms" className="text-indigo-400 hover:text-indigo-300 hover:underline underline-offset-4 transition-colors">
                       Terms of Service
                     </a>{" "}
                     and{" "}
                     <a href="/privacy" className="text-indigo-400 hover:text-indigo-300 hover:underline underline-offset-4 transition-colors">
                       Privacy Policy
                     </a>.
                   </p>
                </div>

             </div>
          </div>

        </div>
      </div>
    </div>
  );
}