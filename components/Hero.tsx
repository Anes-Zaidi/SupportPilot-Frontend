"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full bg-gradient-to-br from-blue-50 to-white py-16" id="hero">
      <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            AI-Powered Customer Service for E-Commerce on WhatsApp, Instagram & Facebook
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            AceKya AI helps businesses automate repetitive tasks and deliver instant, accurate customer support. Our AI handles DMs, answers questions, takes orders, fills Google Sheets, and even confirms orders by phone—so you can focus on growing your business. <span className="block mt-2 text-blue-600 font-semibold">This is just one of our many AI solutions.</span>
          </p>
          <div className="flex gap-4">
            <Link href="/signup" className="px-6 py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition">
              Get Started
            </Link>
            <a href="#demo" className="px-6 py-3 bg-white border border-blue-600 text-blue-600 rounded-md font-semibold hover:bg-blue-50 transition">
              Watch Demo
            </a>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <img
            src="/hero-illustration.svg"
            alt="Acekya AI Illustration"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
} 