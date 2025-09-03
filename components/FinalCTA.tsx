"use client";
import React from 'react';
import Link from 'next/link';
import { FaRocket, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { TRUSTED_BY_BUSINESSES, ALWAYS_AVAILABLE } from "../app/core/constants";

const benefits = [
  "✅ AI-powered customer service",
  `✅ ${ALWAYS_AVAILABLE} customer support automation`, 
  "✅ Multi-channel management",
  "✅ Smart order tracking",
  "✅ No setup fees or hidden costs",
  "✅ Cancel anytime"
];

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, white 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, white 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center">
          {/* Main Headline */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white text-sm font-medium rounded-full mb-6">
              <FaRocket className="w-4 h-4" />
              READY TO TRANSFORM YOUR BUSINESS?
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to automate your 
              <span className="text-yellow-300"> growth?</span>
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Join {TRUSTED_BY_BUSINESSES}+ ecommerce businesses already using AceKya AI to provide instant customer service, 
              manage orders automatically, and grow faster than ever.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-white bg-white/10 rounded-lg px-4 py-3">
                <span className="text-green-300 font-semibold">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              href="/signup"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <FaRocket className="w-5 h-5 group-hover:animate-bounce" />
              Get Started Free Today
              <FaArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="#demo"
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-200"
            >
              📽️ Watch Demo
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-blue-100">
            <div className="flex items-center gap-2">
              <FaCheckCircle className="w-4 h-4" />
              <span className="text-sm">Setup in 15 minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="w-4 h-4" />
              <span className="text-sm">No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="w-4 h-4" />
              <span className="text-sm">Cancel anytime</span>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-blue-100 text-lg">
              <span className="font-semibold text-white">{TRUSTED_BY_BUSINESSES}+ businesses</span> are already growing with AceKya AI
            </p>
            <div className="flex justify-center mt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-white font-semibold text-sm"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-5 w-16 h-16 bg-white/10 rounded-full blur-lg animate-bounce delay-500"></div>
    </section>
  );
}
