"use client";
import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  MessageSquare, 
  Play, 
  Calendar, 
  RefreshCw,
  CheckCircle2,
  MapPin,
  Mail,           
  MessageCircle,  
  Send            
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useImmediateAnimation } from "@/hooks/useImmediateAnimation";
import NoCreditCardBadge from "./NoCreditCardBadge";
import { 
  RESPONSE_TIME_DISPLAY, 
  ALWAYS_AVAILABLE, 
  SERVICE_IMPROVEMENT 
} from "../app/core/constants";
import Badge from "./Badge";
import WorkflowVisual, { themeColorsMap } from "./WorkFlowVisiual";



export default function Hero() {
  const { t } = useTranslation('hero');
  const { getAnimationClasses } = useImmediateAnimation();

  const scenarios = useMemo(() => [
    {
      id: 1,
      user: t('scenarios.1.user', "Sarah Jenkins"),
      initials: "SJ",
      query: t('scenarios.1.query', "Reschedule my 3pm sync to 4pm."),
      actionIcon: Calendar,
      method: "PATCH",
      endpoint: "/calendar/events/evt_123",
      visual: (color: string) => (
        <div className="flex flex-col gap-2 w-full">
          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
            <span>{t('scenarios.1.time_label', "Today")}</span>
          </div>
          <div className="relative h-12 bg-slate-800 rounded border border-slate-700 overflow-hidden">
             <div className="absolute top-2 left-0 right-0 h-[1px] bg-slate-700/50"></div>
             <motion.div 
               initial={{ y: 2 }}
               animate={{ y: 26 }} 
               transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
               className={`absolute left-1 right-1 h-5 rounded ${color.replace('text', 'bg').replace('400', '500/20')} border ${color.replace('text', 'border').replace('400', '500/50')} flex items-center px-2`}
             >
               <span className={`text-[9px] font-bold ${color}`}>{t('scenarios.1.visual', "Weekly Sync")}</span>
             </motion.div>
             <div className="absolute top-6 left-0 right-0 h-[1px] bg-slate-700/50"></div>
          </div>
        </div>
      ),
      response: t('scenarios.1.response', "Done. I've moved the meeting to 4:00 PM."),
      themeColor: "indigo"
    },
    {
      id: 4,
      user: t('scenarios.4.user', "David Ross"),
      initials: "DR",
      query: t('scenarios.4.query', "Email the invoice to billing@acme.com"),
      actionIcon: Mail,
      method: "POST",
      endpoint: "/actions/email/send",
      visual: (color: string) => (
        <div className="w-full flex flex-col gap-2 p-1">
           {/* Email Header Simulation */}
           <div className="flex items-center gap-2 border-b border-slate-700 pb-2">
              <div className={`w-6 h-6 rounded-full ${color.replace('text', 'bg').replace('400', '500/20')} flex items-center justify-center`}>
                 <Mail size={12} className={color} />
              </div>
              <div className="flex-1">
                 <div className="h-1.5 w-20 bg-slate-700 rounded mb-1"></div>
                 <div className="h-1 w-32 bg-slate-800 rounded"></div>
              </div>
           </div>
           {/* Sending Animation */}
           <div className="relative h-8 w-full bg-slate-900 rounded border border-slate-800 overflow-hidden flex items-center justify-center">
              <motion.div
                 initial={{ x: -50, opacity: 0 }}
                 animate={{ x: 50, opacity: [0, 1, 0] }}
                 transition={{ duration: 1.2, delay: 0.2, ease: "easeInOut" }}
              >
                 <Send size={16} className={color} />
              </motion.div>
              <span className="text-[9px] text-slate-600 font-mono absolute bottom-1 right-2">SMTP: 200 OK</span>
           </div>
        </div>
      ),
      response: t('scenarios.4.response', "Sent. Invoice #4092 has been emailed to billing."),
      themeColor: "violet"
    },
    {
      id: 2,
      user: t('scenarios.2.user', "Marcus Chen"),
      initials: "MC",
      query: t('scenarios.2.query', "Where is my package #8821?"),
      actionIcon: MapPin,
      method: "GET",
      endpoint: "/logistics/track/8821",
      visual: (color: string) => (
        <div className="w-full pt-2">
           <div className="flex justify-between text-[10px] text-slate-400 mb-1">
             <span>{t('scenarios.2.visual_transit', "Transit")}</span>
             <span className={color}>{t('scenarios.2.visual_status', "Out for Delivery")}</span>
           </div>
           <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
             <motion.div 
               initial={{ width: "60%" }}
               animate={{ width: "90%" }}
               transition={{ duration: 1, delay: 0.2 }}
               className={`h-full rounded-full ${color.replace('text', 'bg').replace('400', '500')}`}
             />
           </div>
           <div className="mt-2 flex gap-2">
             <div className={`w-2 h-2 rounded-full ${color.replace('text', 'bg').replace('400', '500')} animate-pulse`}></div>
             <span className="text-[9px] text-slate-500">{t('scenarios.2.visual_arriving', "Arriving by 2:00 PM")}</span>
           </div>
        </div>
      ),
      response: t('scenarios.2.response', "It's out for delivery! Expect it by 2:00 PM."),
      themeColor: "cyan"
    },
    {
      id: 5, 
      user: t('scenarios.5.user', "Elena G."),
      initials: "EG",
      query: t('scenarios.5.query', "Text me the verification code."),
      actionIcon: MessageCircle,
      method: "POST",
      endpoint: "/actions/sms/dispatch",
      visual: (color: string) => (
        <div className="w-full flex items-center justify-center">
           <div className="w-48 bg-slate-950 border border-slate-800 rounded-xl p-3 relative">
              {/* Phone Notch Simulation */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-slate-800 rounded-b-lg"></div>
              
              <motion.div 
                 initial={{ scale: 0.8, opacity: 0, y: 10 }}
                 animate={{ scale: 1, opacity: 1, y: 0 }}
                 transition={{ type: "spring", delay: 0.4 }}
                 className={`bg-slate-800 rounded-lg rounded-tl-none p-2 border ${color.replace('text', 'border').replace('400', '500/30')}`}
              >
                 <div className={`text-[10px] ${color} font-mono mb-1`}>{t('scenarios.5.visual_secure', "SecureAuth")}</div>
                 <div className="text-xs text-white">{t('scenarios.5.visual_code', "Your code is:")} <strong>8492</strong></div>
              </motion.div>
           </div>
        </div>
      ),
      response: t('scenarios.5.response', "SMS sent to +1 (555) ***-**92."),
      themeColor: "amber"
    },
    {
      id: 3,
      user: t('scenarios.3.user', "Alicia V."),
      initials: "AV",
      query: t('scenarios.3.query', "Update Acme Corp deal to 'Closed Won'."),
      actionIcon: RefreshCw,
      method: "PUT",
      endpoint: "/crm/deals/deal_99",
      visual: (color: string) => (
        <div className="w-full flex items-center gap-3 bg-slate-800 p-2 rounded border border-slate-700">
           <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-300">ACME</div>
           <div className="flex-1">
              <div className="text-[10px] text-slate-400">{t('scenarios.3.visual_status', "Deal Status")}</div>
              <motion.div 
                 initial={{ opacity: 0, y: 5 }}
                 animate={{ opacity: 1, y: 0 }}
                 key="status-change"
                 className={`text-xs font-bold ${color}`}
              >
                <motion.span
                  initial={{ opacity: 1, display: "block" }}
                  animate={{ opacity: 0, display: "none" }}
                  transition={{ duration: 0.1, delay: 0.5 }}
                >
                  {t('scenarios.3.visual_negotiation', "Negotiation")}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, display: "none" }}
                  animate={{ opacity: 1, display: "block" }}
                  transition={{ duration: 0.1, delay: 0.6 }}
                >
                  {t('scenarios.3.visual_won', "Closed Won")}
                </motion.span>
              </motion.div>
           </div>
        </div>
      ),
      response: t('scenarios.3.response', "Updated! Acme Corp is now marked as Won."),
      themeColor: "emerald"
    }
  ], [t]);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-20 pb-10">
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* LEFT COLUMN: Text Content */}
          <div className="text-center lg:text-left">
            <Badge title={t('badge', 'AI Copilots for customer support')} />

            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight ${getAnimationClasses(100)}`}>
               {t('title', 'Build AI Agents That Actually Take Action.').split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {i === 0 ? line : <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400"><br/>{line}</span>}
                  </React.Fragment>
               ))}
            </h1>

            <p className={`text-lg text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed ${getAnimationClasses(300)}`}>
               {t('subtitle', 'Stop settling for passive chatbots. Visually build AI copilots that integrate with your APIs to resolve tickets, look up orders, and manage workflows automatically.')}
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 mb-10 items-center justify-center lg:justify-start ${getAnimationClasses(500)}`}>
              <Link href="/signup">
                <button className="group inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-500 transition-all duration-200 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]">
                   {t('startForFree', 'Start Building')}
                   <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                </button>
              </Link>
              <Link href="/request-demo">
                <button className="inline-flex items-center gap-2 px-8 py-3.5 text-slate-300 border border-slate-700 rounded-lg font-semibold text-lg hover:text-white hover:border-slate-500 hover:bg-slate-800/50 transition-all duration-200">
                   <Play size={16} /> {t('requestDemo', 'View Demo')}
                </button>
              </Link>
            </div>

            <div className={`flex justify-center lg:justify-start opacity-70 ${getAnimationClasses(700)}`}>
               <NoCreditCardBadge /> 
            </div>
          </div>

          {/* RIGHT COLUMN: Action Simulator */}
          <div className="relative w-full flex justify-center lg:justify-end">
            <WorkflowVisual scenarios={scenarios} />
          </div>

        </div>

        {/* STATS */}
        <div className="mt-20 border-t border-slate-800 pt-10">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mx-auto">
             <div className="text-center">
               <div className="text-3xl font-bold text-white mb-1">{RESPONSE_TIME_DISPLAY}</div>
               <div className="text-sm text-slate-500 uppercase tracking-wider">{t('stats.responseTime', 'Avg Response Time')}</div>
             </div>
             <div className="text-center border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0">
               <div className="text-3xl font-bold text-white mb-1">{ALWAYS_AVAILABLE}</div>
               <div className="text-sm text-slate-500 uppercase tracking-wider">{t('stats.alwaysAvailable', 'Uptime')}</div>
             </div>
             <div className="text-center border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0">
               <div className="text-3xl font-bold text-white mb-1">{SERVICE_IMPROVEMENT}</div>
               <div className="text-sm text-slate-500 uppercase tracking-wider">{t('stats.fasterService', 'Faster Resolution')}</div>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
}