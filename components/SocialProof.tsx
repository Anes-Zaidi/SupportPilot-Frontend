"use client";
import React from 'react';
import { FaStar, FaQuoteLeft, FaArrowRight } from 'react-icons/fa';
import { TRUSTED_BY_BUSINESSES, RESPONSE_TIME_DISPLAY, ALWAYS_AVAILABLE } from "../app/core/constants";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder, StyleHub Boutique",
    content: "AceKya AI transformed our customer service overnight. We went from 4-hour response times to instant replies. Sales increased 40% in the first month!",
    rating: 5,
    avatar: "SC",
    metric: "40% sales increase"
  },
  {
    name: "Marcus Rodriguez",
    role: "Owner, TechGear Pro",
    content: "Managing WhatsApp, Instagram, and Facebook was chaos. Now everything's in one dashboard. Saved us 120+ hours per month and our customers love the fast responses.",
    rating: 5,
    avatar: "MR",
    metric: "120+ hours saved/month"
  },
  {
    name: "Lisa Thompson",
    role: "CEO, GreenLife Essentials",
    content: "The AI handles 80% of our customer inquiries perfectly. We can focus on growing the business instead of answering the same questions all day.",
    rating: 5,
    avatar: "LT",
    metric: "80% automation rate"
  }
];

  const stats = [
    { number: "95%", label: "Customer Satisfaction" },
    { number: `${TRUSTED_BY_BUSINESSES}+`, label: "Ecommerce Stores" },
    { number: RESPONSE_TIME_DISPLAY, label: "Average Response Time" },
    { number: ALWAYS_AVAILABLE, label: "Always Available" }
  ];

export default function SocialProof() {
  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-6">
            ⭐ TRUSTED BY {TRUSTED_BY_BUSINESSES}+ BUSINESSES
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Real Results from Real Businesses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. See how ecommerce businesses are growing with AceKya AI.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative mb-6">
                <FaQuoteLeft className="absolute -top-2 -left-2 w-6 h-6 text-blue-200" />
                <p className="text-gray-700 leading-relaxed italic pl-4">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Metric Highlight */}
              <div className="mb-6">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                  📈 {testimonial.metric}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Beta Success Badge */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl font-semibold text-lg">
            <span>🚀 Beta users saved 120+ hours/month on average</span>
            <FaArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
