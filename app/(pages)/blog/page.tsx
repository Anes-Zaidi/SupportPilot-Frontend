"use client";
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Search, 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  Tag, 
  Zap, 
  BookOpen,
  Filter
} from 'lucide-react';
import PageNavigation from '@/components/PageNavigation';
import { COMPANY_NAME } from '@/app/core/constants';

// --- CONFIGURATION ---
const blogCategories = [
  "All",
  "AI Engineering", 
  "Ecommerce Strategy",
  "System Architecture",
  "Case Studies",
  "Product Updates"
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
    tags: ["AI", "ROI", "Enterprise"]
  },
  // Add more mock data here if needed to test grid layout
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
        <title>Blog - {COMPANY_NAME} | Technical Insights & Updates</title>
        <meta name="description" content="Deep dives into AI architecture, customer support automation, and system scaling." />
      </Head>

      <div className="min-h-screen bg-slate-950 font-sans text-slate-400 overflow-hidden">
        
        {/* GLOBAL BACKGROUNDS */}
        <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
        <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

        <div className="relative z-10">
          
          <PageNavigation 
            title="Blog"
            subtitle="Knowledge Base"
            backUrl="/"
            backText="Return to Console"
            variant="dark"
          />

          {/* 1. HERO SECTION */}
          <section className="relative pt-20 pb-16 border-b border-slate-800/50">
            <div className="max-w-6xl mx-auto px-4 text-center">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
                 <BookOpen size={12} />
                 <span>ENGINEERING & STRATEGY</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Insights from the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                  Automation Frontier
                </span>
              </h1>
              
              <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                Technical deep dives, implementation guides, and strategic analysis on the future of autonomous support.
              </p>

              {/* Technical Search Bar */}
              <div className="max-w-lg mx-auto relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity" />
                <div className="relative flex items-center bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl focus-within:border-indigo-500 transition-colors">
                   <div className="pl-4 text-slate-500">
                      <Search size={18} />
                   </div>
                   <input
                    type="text"
                    placeholder="Search documentation..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 px-4 py-3.5"
                   />
                   <div className="pr-4 hidden sm:block">
                      <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 text-xs font-mono">⌘K</kbd>
                   </div>
                </div>
              </div>

            </div>
          </section>

          {/* 2. CATEGORY FILTER (Tab Style) */}
          <section className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
            <div className="max-w-6xl mx-auto px-4 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1 py-4">
                <Filter size={14} className="text-slate-500 mr-2 shrink-0" />
                {blogCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap
                      ${selectedCategory === category
                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.2)]'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                      }
                    `}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 3. FEATURED POST (Hero Card) */}
          {featuredPosts.length > 0 && (
            <section className="py-12 max-w-6xl mx-auto px-4">
               <div className="flex items-center gap-2 mb-6 text-sm font-bold text-white uppercase tracking-wider">
                  <Zap size={16} className="text-yellow-400" fill="currentColor" /> Featured Analysis
               </div>
               
               {featuredPosts.map((post) => (
                 <Link key={post.id} href={`/blog/${post.id}`}>
                   <article className="group relative bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300">
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="grid md:grid-cols-2 gap-0">
                          {/* Image Side */}
                          <div className="relative h-64 md:h-auto overflow-hidden">
                             <div className="absolute inset-0 bg-indigo-900/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
                             <img 
                               src={post.image} 
                               alt={post.title}
                               className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
                             />
                          </div>
                          
                          {/* Content Side */}
                          <div className="p-8 md:p-10 flex flex-col justify-center relative z-20">
                             <div className="flex items-center gap-3 mb-4 text-xs font-mono text-indigo-400">
                                <span className="px-2 py-1 bg-indigo-500/10 rounded border border-indigo-500/20">{post.category.toUpperCase()}</span>
                                {/* FIX: Wrapped the // in quotes to avoid linter error */}
                                <span>{'//'} {post.readTime}</span>
                             </div>
                             
                             <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-indigo-200 transition-colors">
                                {post.title}
                             </h2>
                             
                             <p className="text-slate-400 mb-6 line-clamp-3 leading-relaxed">
                                {post.excerpt}
                             </p>
                             
                             <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-800">
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                   <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold">AN</div>
                                   <span>{post.author}</span>
                                </div>
                                <span className="flex items-center gap-2 text-indigo-400 text-sm font-bold group-hover:translate-x-1 transition-transform">
                                   Read Analysis <ArrowRight size={16} />
                                </span>
                             </div>
                          </div>
                      </div>
                   </article>
                 </Link>
               ))}
            </section>
          )}

          {/* 4. POST GRID */}
          <section className="py-12 max-w-6xl mx-auto px-4">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.filter(p => !p.featured).map((post) => (
                   <Link key={post.id} href={`/blog/${post.id}`}>
                      <article className="h-full flex flex-col group bg-slate-900/40 border border-slate-800 rounded-xl overflow-hidden hover:bg-slate-900 hover:border-slate-700 hover:shadow-2xl transition-all duration-300">
                         {/* Image */}
                         <div className="relative h-48 overflow-hidden">
                            <img 
                              src={post.image} 
                              alt={post.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-white border border-slate-800">
                               {post.category}
                            </div>
                         </div>
                         
                         {/* Body */}
                         <div className="flex-1 p-6 flex flex-col">
                            <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                               <span className="flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
                               <span className="flex items-center gap-1"><Clock size={12}/> {post.readTime}</span>
                            </div>
                            
                            <h3 className="text-lg font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                               {post.title}
                            </h3>
                            
                            <p className="text-sm text-slate-400 line-clamp-3 mb-4 flex-1">
                               {post.excerpt}
                            </p>
                            
                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mt-auto">
                               {post.tags.slice(0,2).map(tag => (
                                  <span key={tag} className="text-[10px] px-2 py-1 bg-slate-800 text-slate-400 rounded flex items-center gap-1">
                                     <Tag size={10} /> {tag}
                                  </span>
                               ))}
                            </div>
                         </div>
                      </article>
                   </Link>
                ))}
             </div>

             {/* Empty State */}
             {filteredPosts.length === 0 && (
                <div className="py-20 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/20">
                   <div className="inline-flex p-4 rounded-full bg-slate-900 text-slate-500 mb-4">
                      <Search size={32} />
                   </div>
                   <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                   <p className="text-slate-500">Try adjusting your search query or filters.</p>
                </div>
             )}
          </section>

          {/* 5. NEWSLETTER (Terminal Style) */}
          <section className="py-24 max-w-4xl mx-auto px-4">
             <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none" />
                
                <div className="bg-slate-950/80 rounded-xl p-8 md:p-12 text-center backdrop-blur-sm relative z-10">
                   <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      Join the <span className="text-indigo-400">Intelligence Network</span>
                   </h2>
                   <p className="text-slate-400 mb-8 max-w-lg mx-auto">
                      Receive weekly engineering updates, system architecture deep dives, and scaling strategies directly to your inbox.
                   </p>
                   
                   <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                      <input 
                        type="email" 
                        placeholder="developer@company.com"
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder-slate-600"
                      />
                      <button className="bg-white text-slate-950 font-bold px-6 py-3 rounded-lg hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
                          Subscribe <ArrowRight size={16} />
                      </button>
                   </form>
                   <p className="text-xs text-slate-600 mt-4">
                      No spam. Unsubscribe at any time.
                   </p>
                </div>
             </div>
          </section>

        </div>
      </div>
    </>
  );
}