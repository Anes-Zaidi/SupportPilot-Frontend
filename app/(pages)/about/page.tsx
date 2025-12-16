"use client";
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Lightbulb, 
  Users, 
  ShieldCheck, 
  Heart, 
  TrendingUp, 
  Globe, 
  Clock, 
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { 
  COMPANY_NAME, 
  BUSINESSES_WAITING, 
  TRUSTED_BY_BUSINESSES, 
  RESPONSE_TIME_DISPLAY, 
  ALWAYS_AVAILABLE, 
  SERVICE_IMPROVEMENT,
  CLIENT_CONFIG 
} from "../../core/constants";
import PageNavigation from '@/components/PageNavigation';
import BottomCTA from '@/components/BottomCTA';

// --- DATA CONFIGURATION ---
const stats = [
  { number: `${BUSINESSES_WAITING}+`, label: "Businesses Served", icon: Globe },
  { number: `${TRUSTED_BY_BUSINESSES}+`, label: "Conversations Handled", icon: MessageCircleIcon },
  { number: SERVICE_IMPROVEMENT, label: "Satisfaction Rate", icon: Heart },
  { number: RESPONSE_TIME_DISPLAY, label: "Avg Response Time", icon: Clock }
];

const companyValues = [
  {
    icon: Heart,
    title: "Customer Obsession",
    description: "We don't just build software; we solve problems. Every line of code is written with the end-user's growth in mind."
  },
  {
    icon: Lightbulb,
    title: "Relentless Innovation",
    description: "We refuse to settle for 'good enough.' We are constantly pushing the boundaries of LLM capabilities for small business."
  },
  {
    icon: ShieldCheck,
    title: "Uncompromising Security",
    description: "Trust is our currency. Your proprietary data and customer interactions are protected by bank-level encryption."
  },
  {
    icon: Users,
    title: "Universal Accessibility",
    description: "Advanced AI shouldn't be gated behind enterprise pricing. We are democratizing intelligence for everyone."
  }
];

const milestones = [
  {
    date: "2025-07",
    title: "System Initialization",
    description: `Founded ${COMPANY_NAME} to bridge the gap between enterprise AI and small business needs.`
  },
  {
    date: "2025-08",
    title: "First Deployment",
    description: "Beta launch with select partners. Successfully reduced response times by 90% in the first week."
  },
  {
    date: "2025-09",
    title: "Scaling Architecture",
    description: "Expanded infrastructure to handle thousands of concurrent conversations with zero latency."
  },
  {
    date: "FUTURE",
    title: "Global Intelligence",
    description: "Building the world's most accessible autonomous support agent network."
  }
];

// Helper for icons (since we can't import MessageCircleIcon directly from lucide in the array above if not defined)
function MessageCircleIcon(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" viewBox="0 0 24 24" 
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us - {COMPANY_NAME} | Our Story & Mission</title>
        <meta name="description" content={`Learn about ${COMPANY_NAME}'s mission to democratize AI customer service.`} />
      </Head>

      <div className="min-h-screen bg-slate-950 overflow-hidden font-sans text-slate-400">
        
        {/* GLOBAL BACKGROUND ELEMENTS */}
        <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none z-0" />

        {/* CONTENT WRAPPER */}
        <div className="relative z-10">
          
          <PageNavigation 
            title="About"
            subtitle="Our Story & Mission"
            backUrl="/"
            backText="Back to Home"
            variant="dark"
          />

          {/* 1. HERO SECTION */}
          <section className="relative pt-20 pb-32">
            <div className="max-w-6xl mx-auto px-4 text-center">
              
              {/* Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-8"
              >
                 <Rocket size={12} />
                 <span>MISSION CONTROL</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight"
              >
                Democratizing <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                  Artificial Intelligence
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl text-slate-400 max-w-2xl mx-auto mb-16 leading-relaxed"
              >
                We build the infrastructure that allows small businesses to compete with giants. 
                Enterprise-grade support automation, accessible to everyone.
              </motion.p>

              {/* Stats Grid */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-indigo-500/30 transition-colors group">
                    <div className="flex justify-center mb-3 text-indigo-500 group-hover:scale-110 transition-transform">
                      <stat.icon size={24} />
                    </div>
                    <div className="text-3xl font-bold text-white font-mono mb-1">{stat.number}</div>
                    <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 2. STORY SECTION */}
          <section className="py-20 border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-4">
              <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
                
                {/* Text Content */}
                <div>
                  <h2 className="text-3xl font-bold text-white mb-6">
                    The Origin Story
                  </h2>
                  <div className="prose prose-invert prose-lg text-slate-400">
                    <p className="mb-4">
                      It started with a simple observation: <span className="text-white font-medium">Latency kills sales.</span> Small businesses were losing customers not because their product was bad, but because they couldn&apos;t respond at 2 AM.
                    </p>
                    <p className="mb-4">
                      While corporations deployed armies of agents and expensive enterprise software, entrepreneurs were stuck answering DMs manually, glued to their phones. We experienced this pain firsthand—waiting hours for a simple answer, feeling like a ticket number rather than a human.
                    </p>
                    <p>
                      We built {COMPANY_NAME} to level the playing field. To give a solo founder the same support capabilities as a Fortune 500 company. We believe that <span className="text-white font-medium">{ALWAYS_AVAILABLE}</span> shouldn't be a luxury feature.
                    </p>
                  </div>
                </div>
                
                {/* Visual Card */}
                <div className="mt-12 lg:mt-0 relative">
                   {/* Decorative Glow */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-cyan-500/20 blur-2xl rounded-full" />
                   
                   <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-20">
                        <Rocket size={100} />
                      </div>
                      
                      <div className="relative z-10">
                        <div className="w-16 h-16 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400 border border-indigo-500/30">
                          <TrendingUp size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">
                          Our Mission Directive
                        </h3>
                        <p className="text-slate-300 leading-relaxed border-l-2 border-indigo-500 pl-4">
                          "To democratize AI-powered customer service, making it accessible and affordable 
                          for businesses of all sizes, so every entrepreneur can provide world-class 
                          customer experiences."
                        </p>
                        <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 font-mono">
                          <CheckCircle2 size={14} className="text-emerald-500" />
                          <span>STATUS: ACTIVE</span>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. VALUES GRID */}
          <section className="py-24">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Core Principles
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                  The operating system behind our decision making.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {companyValues.map((value, index) => (
                  <div key={index} className="group bg-slate-900/40 rounded-2xl p-8 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900/60 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors" />
                    
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-white shadow-lg border border-slate-700">
                        <value.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed text-sm">
                        {value.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. TIMELINE (ROADMAP) */}
          <section className="py-24 border-t border-slate-800 bg-slate-950">
            <div className="max-w-3xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-white mb-4">
                  System Roadmap
                </h2>
                <p className="text-slate-400">
                  Tracing our execution path from initialization to global scale.
                </p>
              </div>

              <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    
                    {/* Dot */}
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:border-indigo-500 transition-colors">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
                    </div>
                    
                    {/* Content Card */}
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm hover:border-slate-600 transition-colors">
                      <div className="flex items-center justify-between space-x-2 mb-2">
                        <h3 className="font-bold text-white text-lg">{milestone.title}</h3>
                        <span className="font-mono text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-500/20">
                          {milestone.date}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. CTA */}
          <div className="py-24 px-4 border-t border-slate-800/50 bg-gradient-to-b from-slate-950 to-indigo-950/20">
            <div className="max-w-4xl mx-auto">
              <BottomCTA
                title="Ready to Initialize?"
                description="Whether you're a business looking to automate or a developer wanting to contribute, our ecosystem is open."
                primaryButton={{
                  text: "Start Free Trial",
                  href: "/signup",
                  icon: <Rocket className="w-4 h-4" />
                }}
                secondaryButton={{
                  text: "Join the Team",
                  href: `mailto:${CLIENT_CONFIG.SUPPORT_EMAIL}`,
                  icon: <Users className="w-4 h-4" />,
                  variant: "email" // Assuming outline variant exists in your component
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </>
  );
}