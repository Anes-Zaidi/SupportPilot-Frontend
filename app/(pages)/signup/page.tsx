"use client";
import React, { useState } from "react";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { FaBolt, FaGoogle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import AceKyaLogo from "@/components/AceKyaLogo";
import { BUSINESSES_WAITING } from "@/app/core/constants";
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
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-12">
      {/* Language Switcher */}
      <div className="absolute w-full px-10 flex items-center justify-between  top-4 right-4 z-20">
        <AceKyaLogo/>
        <LanguageSwitcher />
      </div>
      
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Welcome Section */}
        <div className="text-center mb-4 animate-fade-in">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">
            {t('googleSignup.title')}
          </h1>

          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            {t('googleSignup.subtitle')}
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-xl hover:border-blue-300 hover:shadow-2xl transition-all duration-300">
          <div className="text-center mb-6">
            <div className="flex flex-col items-center justify-center">
              <h2 className="text-2xl flex items-center justify-center font-bold text-gray-900 mb-2">
                {t('googleSignup.getStarted')}
              </h2>
              <h2 className="text-2xl flex items-center justify-center font-bold text-gray-900 mb-2 gap-2">
                {t('googleSignup.seconds')}
                <FaBolt className="text-blue-600" size={30} />
              </h2>
            </div>
            <p className="text-gray-600">
              {t('googleSignup.description')}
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
                <span>{t('googleSignup.connecting')}</span>
              </div>
            ) : (
              <>
                <FaGoogle className="w-6 h-6 text-red-500 group-hover:scale-110 transition-transform duration-200" />
                <span>{t('googleSignup.continueWithGoogle')}</span>
              </>
            )}
          </button>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            {t('googleSignup.joinBusinesses', { BUSINESSES_WAITING })}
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
