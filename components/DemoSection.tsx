"use client";
import React, { useState } from 'react';
import { FaPlay, FaChevronLeft, FaChevronRight, FaMobile, FaDesktop, FaComments, FaClock } from 'react-icons/fa';

const demoScreenshots = [
  {
    title: "Unified Dashboard",
    description: "Manage all your customer conversations from one beautiful dashboard",
    image: "/api/placeholder/600/400",
    features: ["Multi-channel inbox", "Real-time notifications", "Customer history"]
  },
  {
    title: "AI Chat in Action",
    description: "Watch our AI handle customer inquiries with human-like responses",
    image: "/api/placeholder/600/400", 
    features: ["Instant responses", "Order tracking", "Product recommendations"]
  },
  {
    title: "Analytics & Insights",
    description: "Track performance and grow your business with actionable insights",
    image: "/api/placeholder/600/400",
    features: ["Revenue tracking", "Response metrics", "Customer satisfaction"]
  }
];

export default function DemoSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % demoScreenshots.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + demoScreenshots.length) % demoScreenshots.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 text-sm font-medium rounded-full mb-6">
            🎬 SEE IT IN ACTION
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            See AceKya AI in Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A picture is worth a thousand words. See exactly how AceKya AI transforms your customer service and grows your business.
          </p>
        </div>

        {/* Demo Video Section */}
        <div className="mb-16">
          <div className="relative max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-1">
              <div className="bg-white rounded-2xl p-8 text-center">
                <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl flex items-center justify-center mb-6">
                  <button className="group w-20 h-20 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200 shadow-lg">
                    <FaPlay className="w-8 h-8 text-blue-600 ml-1 group-hover:text-blue-700" />
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Watch 2-Minute Demo
                </h3>
                <p className="text-gray-600 mb-6">
                  See how Sarah from StyleHub Boutique increased her sales by 40% using AceKya AI
                </p>
                <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <FaClock className="w-4 h-4" />
                    <span>2:30 min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaPlay className="w-4 h-4" />
                    <span>1,247 views</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshots Carousel */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Product Screenshots
          </h3>
          
          <div className="relative max-w-5xl mx-auto">
            {/* Main Screenshot */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                      <FaComments className="w-12 h-12 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-700 mb-2">
                      {demoScreenshots[activeSlide].title}
                    </h4>
                    <p className="text-gray-600 max-w-md">
                      {demoScreenshots[activeSlide].description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <FaChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <FaChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Features List */}
            <div className="mt-8 text-center">
              <div className="inline-flex flex-wrap gap-3 justify-center">
                {demoScreenshots[activeSlide].features.map((feature, index) => (
                  <span key={index} className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                    ✨ {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {demoScreenshots.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeSlide ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Device Compatibility */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Works on All Devices
          </h3>
          <div className="flex justify-center gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <FaDesktop className="w-8 h-8 text-blue-600" />
              </div>
              <span className="text-gray-600 font-medium">Desktop</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <FaMobile className="w-8 h-8 text-blue-600" />
              </div>
              <span className="text-gray-600 font-medium">Mobile</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
