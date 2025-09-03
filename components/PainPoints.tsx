"use client";
import React from 'react';
import { FaClock, FaChartLine, FaDollarSign, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { useTranslation } from "react-i18next";
import { RESPONSE_TIME_DISPLAY } from "../app/core/constants";

const painPoints = [
  {
    icon: FaClock,
    problem: "Customers wait too long for replies",
    solution: `AI responds in ${RESPONSE_TIME_DISPLAY}, 24/7`,
    color: "text-red-500",
    solutionColor: "text-green-500"
  },
  {
    icon: FaChartLine,
    problem: "Managing orders across multiple channels is chaotic",
    solution: "Unified dashboard tracks everything in one place",
    color: "text-orange-500",
    solutionColor: "text-blue-500"
  },
  {
    icon: FaDollarSign,
    problem: "Hiring support staff is expensive",
    solution: "AI handles 80% of inquiries automatically",
    color: "text-red-600",
    solutionColor: "text-cyan-500"
  }
];

export default function PainPoints() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            We Know Your <span className="text-red-500">Pain Points</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Running an ecommerce business shouldn't mean drowning in customer service chaos. 
            Here's how we solve your biggest headaches.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="space-y-12">
          {painPoints.map((point, index) => (
            <div key={index} className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Problem Side */}
              <div className="flex-1 text-center lg:text-right">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <point.icon className={`w-8 h-8 ${point.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  The Problem
                </h3>
                <p className="text-lg text-gray-700 font-medium">
                  "{point.problem}"
                </p>
                <div className="mt-4 text-red-500 text-sm font-medium">
                  ❌ Frustrated customers leave
                </div>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <FaArrowRight className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Solution Side */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <FaCheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Our Solution
                </h3>
                <p className="text-lg text-gray-700 font-medium">
                  {point.solution}
                </p>
                <div className="mt-4 text-green-500 text-sm font-medium">
                  ✅ Happy customers, growing business
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold">
            <span>Ready to solve these problems?</span>
            <FaArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
