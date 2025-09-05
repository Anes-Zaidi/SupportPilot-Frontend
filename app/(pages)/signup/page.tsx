"use client";
import React, { useState } from "react";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { FaBolt, FaGoogle } from "react-icons/fa";
import { StoreAffiliate } from "@/app/actions";
import { logger } from "@/app/core";
import { useRouter } from "next/navigation";
import { getCurrentSupabaseUser } from "@/app/lib/session";

export default function SignupPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogleSignup = async () => {
    setLoading(true);
    const { error } = await PublicSupabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });
    if (error) {
      alert(error.message);
      setLoading(false);
    }
    const currUser = await getCurrentSupabaseUser();
    if (currUser) {
      const result = await StoreAffiliate(currUser.id);
      logger.debug("Affiliate result:", result);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-12">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Welcome Section */}
        <div className="text-center mb-4 animate-fade-in">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Welcome to AceKya AI
          </h1>

          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Join thousands of businesses transforming their customer service
            with AI
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300">
          <div className="text-center mb-6">
            <div className="flex flex-col items-center justify-center">
              <h2 className="text-2xl flex items-center justify-center font-bold text-gray-800 mb-2">
                Get Started in
              </h2>
              <h2 className="text-2xl flex items-center justify-center font-bold text-gray-800 mb-2 gap-2">
                Seconds
                <FaBolt className="text-blue-500 animate-pulse" size={30} />
              </h2>
            </div>
            <p className="text-gray-600">
              Easy, fast, and convenient signup gets you started instantly
            </p>
          </div>

          {/* Google Signup Button */}
          <button
            onClick={handleGoogleSignup}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 rounded-xl py-4 px-6 text-gray-700 font-semibold text-lg hover:border-blue-300 hover:bg-blue-50 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none group"
          >
            {loading ? (
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Connecting...</span>
              </div>
            ) : (
              <>
                <FaGoogle className="w-6 h-6 text-red-500 group-hover:scale-110 transition-transform duration-200" />
                <span>Continue with Google</span>
              </>
            )}
          </button>

          {/* Trust Indicators */}
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Secure</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>No spam</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Free forever</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Join 10,000+ businesses already using AceKya AI
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
