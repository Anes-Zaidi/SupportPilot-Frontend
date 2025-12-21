"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutTemplate, 
  Puzzle, 
  TrendingUp, 
  Headphones, 
  Check,
  Zap,
  Globe,
  ShoppingCart,
  Mail
} from "lucide-react";
import { useTranslation } from "react-i18next";



const FEATURES = [
  {
    id: "builder",
    icon: LayoutTemplate,
    color: "indigo",
    // VISUAL: Friendly "Block Builder" Interface
    visual: ({ t }: { t: any }) => (
      <div className="relative w-full h-full p-8 flex flex-col items-center justify-center">
        {/* Central Flow */}
        <div className="flex flex-col gap-4 items-center w-64 z-10">
           {/* Block 1 */}
           <motion.div 
             initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
             className="w-full bg-indigo-600 rounded-lg p-3 text-white text-sm font-medium text-center shadow-lg border border-indigo-400/50"
           >
             {t("items.builder.visual.trigger")}
           </motion.div>
           
           <div className="h-6 w-0.5 bg-slate-700"></div>

           {/* Block 2 */}
           <motion.div 
             initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
             className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-300 text-sm flex items-center gap-3 shadow-lg"
           >
             <div className="w-6 h-6 rounded bg-cyan-500/20 text-cyan-400 flex items-center justify-center"><Zap size={14}/></div>
             <span>{t("items.builder.visual.check")}</span>
           </motion.div>

           <div className="h-6 w-0.5 bg-slate-700"></div>

           {/* Block 3 */}
           <motion.div 
             initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
             className="w-full bg-emerald-600 rounded-lg p-3 text-white text-sm font-medium text-center shadow-lg border border-emerald-400/50"
           >
             {t("items.builder.visual.reply")}
           </motion.div>
        </div>
        
        {/* Floating "Published" Badge */}
        <motion.div 
          initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.8, type: "spring" }}
          className="absolute top-10 right-10 bg-white text-emerald-600 px-4 py-2 rounded-full font-bold shadow-xl border border-emerald-100 flex items-center gap-2 z-20"
        >
          <Check size={16} /> {t("items.builder.visual.live")}
        </motion.div>
      </div>
    )
  },
  {
    id: "integrations",
    icon: Puzzle,
    color: "cyan",
    // VISUAL: Logos connecting to the Central Hub
    visual: ({ t }: { t: any }) => (
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Center Hub */}
        <div className="relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.4)] border border-white/10">
           <Zap size={40} className="text-white" fill="currentColor" />
        </div>

        {/* Orbiting Icons */}
        {[
          { icon: ShoppingCart, color: "bg-green-500", label: "Shopify", delay: 0 },
          { icon: Mail, color: "bg-blue-500", label: "Email", delay: 0.2 },
          { icon: Globe, color: "bg-purple-500", label: "Web", delay: 0.4 },
          { icon: Headphones, color: "bg-orange-500", label: "Zendesk", delay: 0.6 },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              rotate: 360,
              // Calculate circular position
              x: 120 * Math.cos((i * 90) * (Math.PI / 180)), 
              y: 120 * Math.sin((i * 90) * (Math.PI / 180)) 
            }}
            transition={{ delay: item.delay, duration: 0.5 }}
          >
             {/* Connection Line */}
             <motion.div 
               initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 100 }} transition={{ delay: item.delay + 0.3 }}
               className="absolute top-1/2 left-1/2 w-[100px] h-[2px] bg-slate-700 -z-10 origin-left"
               style={{ 
                 transform: `rotate(${(i * 90) + 180}deg) translate(0%, -50%)`, 
               }}
             />
             
             {/* The Icon Bubble */}
             <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center shadow-lg text-white ring-4 ring-slate-900`}>
               <item.icon size={24} />
             </div>
          </motion.div>
        ))}
      </div>
    )
  },
  {
    id: "roi",
    icon: TrendingUp,
    color: "emerald",
    // VISUAL: A simple graph showing tickets going DOWN
    visual: ({ t }: { t: any }) => (
      <div className="w-full h-full p-8 flex flex-col justify-end">
        <div className="absolute top-8 left-8">
           <div className="text-slate-400 text-sm">{t("items.roi.visual.ticketVolume")}</div>
           <div className="text-3xl font-bold text-white flex items-center gap-2">
             -48.5% <span className="text-emerald-400 text-sm font-medium bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">{t("items.roi.visual.roiPositive")}</span>
           </div>
        </div>

        {/* The Chart */}
        <div className="flex items-end justify-between h-40 gap-4">
           {[80, 75, 60, 45, 30, 25].map((h, i) => (
             <motion.div 
               key={i}
               initial={{ height: 0 }}
               animate={{ height: `${h}%` }}
               transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
               className={`w-full rounded-t-lg ${i > 3 ? 'bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'bg-slate-700/50'}`}
             >
               {i === 5 && (
                 <motion.div 
                   initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                   className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-emerald-400 whitespace-nowrap"
                 >
                   {t("items.roi.visual.now")}
                 </motion.div>
               )}
             </motion.div>
           ))}
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-slate-500 font-mono">
          <span>{t("items.roi.visual.month1")}</span>
          <span>{t("items.roi.visual.month6")}</span>
        </div>
      </div>
    )
  },
  {
    id: "safety",
    icon: Headphones,
    color: "blue",
    // VISUAL: Toggle Switch UI (Safety Controls)
    visual: ({ t }: { t: any }) => (
      <div className="w-full h-full p-8 flex flex-col justify-center space-y-4">
         {[
           { label: t("items.safety.visual.profanity"), active: true },
           { label: t("items.safety.visual.competitor"), active: true },
           { label: t("items.safety.visual.handoff"), active: true },
           { label: t("items.safety.visual.tone"), active: true }
         ].map((setting, i) => (
           <motion.div 
             key={i}
             initial={{ x: -20, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             transition={{ delay: i * 0.15 }}
             className="flex items-center justify-between bg-slate-800 p-4 rounded-xl border border-slate-700"
           >
             <span className="text-slate-200 font-medium">{setting.label}</span>
             <div className="w-12 h-6 bg-emerald-500 rounded-full relative shadow-[0_0_10px_rgba(16,185,129,0.3)]">
               <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
             </div>
           </motion.div>
         ))}
      </div>
    )
  }
];



export default function FeaturesBusiness() {
  const { t } = useTranslation('features');
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play logic
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveFeatureIndex((prev) => (prev + 1) % FEATURES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const activeFeature = FEATURES[activeFeatureIndex];
  const VisualComponent = activeFeature.visual;
  const featureData = {
      title: t(`items.${activeFeature.id}.title`),
      description: t(`items.${activeFeature.id}.description`),
  }

  return (
    <section className="relative w-full py-24 bg-slate-950 overflow-hidden" id="features">
      
      {/* 1. BACKGROUND GRID (Copied from Hero) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 2. BACKGROUND AMBIENCE (Copied from Hero) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-2">
        
        {/* Header */}
        <div className="text-center mb-16">
          
          {/* 3. THE BADGE (Copied from Hero) */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
             </span>
             <span>{t("badge")}</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            {t("title")} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              {t("titleHighlight")}
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Feature Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COL: Feature List */}
          <div className="lg:col-span-5 space-y-4">
            {FEATURES.map((feature, index) => {
              const isActive = index === activeFeatureIndex;
              const Icon = feature.icon;

              return (
                <div 
                  key={feature.id}
                  onMouseEnter={() => {
                    setIsAutoPlaying(false);
                    setActiveFeatureIndex(index);
                  }}
                  className={`group cursor-pointer py-6 px-4 rounded-2xl border transition-all duration-300 relative overflow-hidden
                    ${isActive 
                      ? 'bg-white/5 border-indigo-500/50 shadow-2xl' 
                      : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/10'
                    }
                  `}
                >
                  {/* Progress Bar */}
                  {isActive && isAutoPlaying && (
                     <motion.div 
                       initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 5, ease: "linear" }}
                       className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-indigo-500 to-cyan-500"
                     />
                  )}

                  <div className="flex items-start gap-5">
                    <div className={`shrink-0 p-3 rounded-xl transition-colors duration-300 ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-slate-800 text-slate-500'}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className={`font-bold text-xl mb-2 transition-colors ${isActive ? 'text-white' : 'text-slate-400'}`}>
                         {t(`items.${feature.id}.title`)}
                      </h3>
                      <p className={`text-md leading-relaxed transition-colors duration-300 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                        {t(`items.${feature.id}.description`)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COL: Visual Window */}
          <div className="lg:col-span-7 h-[450px] lg:h-[550px]">
            <div className="relative w-full h-full bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm">
              
              {/* Internal Grid for High-Tech Feel */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />

              {/* Window UI Bar */}
              <div className="absolute top-0 left-0 right-0 h-12 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between px-6 z-20 backdrop-blur-md">
                <div className="flex gap-2">
                   <div className="w-3 h-3 rounded-full bg-red-400/20 border border-red-400/50"></div>
                   <div className="w-3 h-3 rounded-full bg-yellow-400/20 border border-yellow-400/50"></div>
                   <div className="w-3 h-3 rounded-full bg-green-400/20 border border-green-400/50"></div>
                </div>
                <div className="text-xs text-center font-medium text-slate-500 uppercase tracking-widest">
                  {featureData.title} {t("preview")}
                </div>
                <div className="w-10"></div> {/* Spacer for centering */}
              </div>

              {/* Dynamic Content */}
              <div className="absolute inset-0 pt-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full"
                  >
                     <VisualComponent t={t} />
                  </motion.div>
                </AnimatePresence>
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(15,23,42,0.4)_100%)] pointer-events-none" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}