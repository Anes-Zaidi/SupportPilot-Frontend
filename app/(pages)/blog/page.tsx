"use client";
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaSearch, FaCalendar, FaClock, FaUser, FaArrowRight, FaTags, FaRocket, FaEnvelope, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import PageNavigation from '@/components/PageNavigation';
import { COMPANY_NAME } from '@/app/core/constants';
import AceKyaLogo from '@/components/AceKyaLogo';

const blogCategories = [
  "All",
  "AI Customer Service", 
  "Ecommerce Tips",
  "Business Growth",
  "Technology Trends",
  "Case Studies"
];

const blogPosts = [
  {
    id: "ai-customer-support-success-stories",
    title: "How Major Companies Are Revolutionizing Customer Support with AI",
    excerpt: "Real results from Verizon, Klarna, Lyft, and other industry leaders. Discover the measurable impact of AI-powered customer support across different industries.",
    category: "Case Studies",
    author: "Anes Nasrallah ZAIDI",
    date: "2025-01-15",
    readTime: "12 min read",
    featured: true,
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=300&fit=crop&crop=center",
    imageAlt: "AI Customer Support Success Stories",
    tags: ["AI", "Case Studies", "Customer Support", "ROI", "Success Stories"]
  }
  // {
  //   id: "ai-customer-service-2024",
  //   title: "The Complete Guide to AI Customer Service in 2024",
  //   excerpt: "Discover how AI is revolutionizing customer service for ecommerce businesses. Learn strategies, benefits, and implementation tips.",
  //   category: "AI Customer Service",
  //   author: "Anes Nasrallah ZAIDI",
  //   date: "2025-08-15",
  //   readTime: "8 min read",
  //   featured: true,
  //   image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop&crop=center",
  //   imageAlt: "AI Customer Service illustration",
  //   tags: ["AI", "Customer Service", "Automation", "Ecommerce"]
  // },
  // {
  //   id: "increase-sales-ai-chatbot",
  //   title: "How AI Chatbots Increased Sales by 40% for Small Businesses",
  //   excerpt: "Real case studies showing how small ecommerce stores used AI chatbots to boost conversions and customer satisfaction.",
  //   category: "Case Studies",
  //   author: "Anes Nasrallah ZAIDI",
  //   date: "2025-08-12",
  //   readTime: "6 min read",
  //   featured: true,
  //   image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=300&fit=crop&crop=center",
  //   imageAlt: "AI Chatbot helping customers",
  //   tags: ["Case Study", "Sales", "ROI", "Small Business"]
  // },
  // {
  //   id: "ecommerce-customer-support-mistakes",
  //   title: "7 Costly Customer Support Mistakes Killing Your Ecommerce Business",
  //   excerpt: "Avoid these common customer service pitfalls that drive customers away and hurt your bottom line.",
  //   category: "Ecommerce Tips",
  //   author: "Anes Nasrallah ZAIDI",
  //   date: "2025-08-10",
  //   readTime: "5 min read",
  //   featured: false,
  //   image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=300&fit=crop&crop=center",
  //   imageAlt: "Customer support mistakes illustration",
  //   tags: ["Customer Support", "Mistakes", "Best Practices"]
  // },
  // {
  //   id: "whatsapp-business-automation",
  //   title: "WhatsApp Business Automation: Complete Setup Guide",
  //   excerpt: "Step-by-step guide to automating your WhatsApp Business with AI for better customer engagement.",
  //   category: "Technology Trends",
  //   author: "Anes Nasrallah ZAIDI",
  //   date: "2025-08-08",
  //   readTime: "7 min read",
  //   featured: false,
  //   image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=300&fit=crop&crop=center",
  //   imageAlt: "WhatsApp Business automation",
  //   tags: ["WhatsApp", "Automation", "Setup Guide"]
  // },
  // {
  //   id: "24-7-customer-service-benefits",
  //   title: "Why 24/7 Customer Service is Essential for Ecommerce Success",
  //   excerpt: "Learn why round-the-clock customer support is crucial for modern ecommerce and how to implement it cost-effectively.",
  //   category: "Business Growth",
  //   author: "Anes Nasrallah ZAIDI",
  //   date: "2025-08-05",
  //   readTime: "4 min read",
  //   featured: false,
  //   image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=300&fit=crop&crop=center",
  //   imageAlt: "24/7 Customer Service",
  //   tags: ["24/7 Support", "Customer Experience", "Growth"]
  // },
  // {
  //   id: "ai-vs-human-customer-service",
  //   title: "AI vs Human Customer Service: Finding the Perfect Balance",
  //   excerpt: "Discover when to use AI and when human touch is essential for optimal customer experience.",
  //   category: "AI Customer Service",
  //   author: "Anes Nasrallah ZAIDI",
  //   date: "2025-08-03",
  //   readTime: "6 min read",
  //   featured: false,
  //   image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop&crop=center",
  //   imageAlt: "AI vs Human Customer Service",
  //   tags: ["AI vs Human", "Customer Experience", "Strategy"]
  // }
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <>
      <Head>
        <title>Blog - {COMPANY_NAME} | AI Customer Service Insights & Tips</title>
        <meta name="description" content="Expert insights on AI customer service, ecommerce automation, and business growth strategies. Learn how to scale your business with AI-powered customer support." />
        <meta name="keywords" content="AI customer service blog, ecommerce automation, chatbot tips, business growth, customer support strategies" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="{COMPANY_NAME} Blog - AI Customer Service Insights" />
        <meta property="og:description" content="Expert insights on AI customer service and ecommerce automation to help grow your business." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://acekya.ai/blog" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-slate-950">
        {/* Header */}
        <PageNavigation 
          title="Blog"
          subtitle="AI Customer Service Insights"
          backUrl="/"
          backText="Back to Home"
          variant="dark"
        />

        {/* Breadcrumb Navigation */}
        <div className="bg-slate-900 border-b border-slate-700">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <nav className="flex items-center space-x-2 text-sm text-slate-400">
              <Link href="/" className="hover:text-blue-400 transition-colors">
                Home
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-white font-medium">Blog</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              AI Customer Service <span className="text-blue-400">Insights</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8">
              Expert tips, strategies, and insights to help you leverage AI for better customer service 
              and accelerated business growth.
            </p>

            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400"
              />
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="py-16 bg-slate-900">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-white mb-12 text-center">
                Featured Articles
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredPosts.map((post) => (
                  <Link key={post.id} href={`/blog/${post.id}`}>
                    <article className="group bg-slate-800 rounded-2xl shadow-lg border border-slate-700 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="aspect-video bg-slate-700 overflow-hidden relative">
                        <img
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://via.placeholder.com/600x300/3B82F6/FFFFFF?text=${encodeURIComponent(post.title)}`;
                          }}
                        />
                        {/* Image overlay with category */}
                        <div className="absolute top-3 left-3">
                          <span className="px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                            {post.category}
                          </span>
                        </div>
                        {/* Featured badge */}
                        <div className="absolute top-3 right-3">
                          <span className="px-2 py-1 bg-green-600 text-white text-xs font-medium rounded-full">
                            Featured
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                            {post.category}
                          </span>
                          <span className="text-sm text-slate-400">Featured</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-slate-400 mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-sm text-slate-500">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <FaUser className="w-3 h-3" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <FaClock className="w-3 h-3" />
                              <span>{post.readTime}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaCalendar className="w-3 h-3" />
                            <span>{new Date(post.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Categories Filter */}
        <section className="py-8 bg-slate-900">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-wrap gap-3 justify-center">
              {blogCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* All Posts */}
        <section className="py-16 bg-slate-950">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-white">
                {selectedCategory === "All" ? "All Articles" : selectedCategory}
              </h2>
              <span className="text-slate-400">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <article className="group bg-slate-800 rounded-2xl shadow-lg border border-slate-700 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="aspect-video bg-slate-700 overflow-hidden relative">
                      <img
                        src={post.image}
                        alt={post.imageAlt || post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://via.placeholder.com/600x300/3B82F6/FFFFFF?text=${encodeURIComponent(post.title)}`;
                        }}
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-1 bg-slate-800/90 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-slate-700 text-slate-300 text-sm font-medium rounded-full">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-slate-400 mb-4 text-sm line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-2 mb-3">
                        <FaTags className="w-3 h-3 text-slate-500" />
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="px-2 py-1 bg-blue-600/20 text-blue-400 text-xs rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <FaClock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaCalendar className="w-3 h-3" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-white mb-2">No articles found</h3>
                <p className="text-slate-400">Try adjusting your search or category filter.</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Stay Updated with AI Insights
            </h2>
            <p className="text-blue-100 mb-8 text-lg">
              Get the latest articles on AI customer service and business growth delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                Subscribe
                <FaArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

