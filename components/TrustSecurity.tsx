"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, Zap, CheckCircle, Server, EyeOff, Sliders } from "lucide-react";
import { useTranslation } from "react-i18next";
import { themeColorsMap } from "./WorkFlowVisiual"; 



const getFeatures = (t: any) => {

  return [
    {
      id: "privacy",
      title: t("trustSecurity.features.privacy.title"),
      description: t("trustSecurity.features.privacy.description"),
      detail: t("trustSecurity.features.privacy.detail"),
      icon: EyeOff,
      color: "indigo",
      visualData: { 
        label: t("trustSecurity.features.privacy.monitor.label"), 
        status: t("trustSecurity.features.privacy.monitor.status"), 
        value: t("trustSecurity.features.privacy.monitor.value") 
      }
    },
    {
      id: "control",
      title: t("trustSecurity.features.control.title"),
      description: t("trustSecurity.features.control.description"),
      detail: t("trustSecurity.features.control.detail"),
      icon: Sliders,
      color: "cyan",
      visualData: { 
        label: t("trustSecurity.features.control.monitor.label"), 
        status: t("trustSecurity.features.control.monitor.status"), 
        value: t("trustSecurity.features.control.monitor.value") 
      }
    },
    {
      id: "speed",
      title: t("trustSecurity.features.speed.title"),
      description: t("trustSecurity.features.speed.description"),
      detail: t("trustSecurity.features.speed.detail"),
      icon: Zap,
      color: "blue",
      visualData: { 
        label: t("trustSecurity.features.speed.monitor.label"), 
        status: t("trustSecurity.features.speed.monitor.status"), 
        value: t("trustSecurity.features.speed.monitor.value") 
      }
    }
  ];
}




const SecurityMonitor = ({ activeIndex }: { activeIndex: number }) => {
  const { t } = useTranslation('landing');
  const SECURITY_FEATURES = getFeatures(t);

  const activeFeature = SECURITY_FEATURES[activeIndex];

  
  // Dynamic Theme Logic: We grab the color set based on the active feature
  // Fallback to indigo if the key isn't found
  // @ts-ignore - handling potential key mismatch if types aren't strict in Hero import
  const theme = themeColorsMap[activeFeature.color] || themeColorsMap['indigo'];

  return (
    <div className="relative h-[350px] w-full max-w-md mx-auto bg-slate-950/50 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl flex flex-col">
      
      {/* 1. Internal Grid (High Tech Feel) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900/50 relative z-10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
        </div>
        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-2">
           <Server size={10} /> {t('trustSecurity.monitor.title')}
        </div>
      </div>

      {/* Main Visual Content */}
      <div className="flex-1 relative flex items-center justify-center p-6 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-full"
          >
            {/* Central Animated Icon */}
            <div className="flex justify-center mb-6">
              <div className={`relative w-20 h-20 rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center ${theme.fill} shadow-[0_0_30px_rgba(0,0,0,0)]`}>
                <activeFeature.icon className={`w-10 h-10 ${theme.text}`} strokeWidth={1.5} />
                
                {/* Orbiting Ring Animation */}
                <motion.div 
                  className={`absolute inset-0 rounded-full border-2 border-dashed ${theme.border}`}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>

            {/* Code / Status Block */}
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 font-mono text-xs shadow-lg">
              <div className="flex justify-between items-center mb-2 border-b border-slate-800 pb-2">
                <span className="text-slate-500">{t('trustSecurity.monitor.checkId')}</span>
                <span className={`${theme.text}`}>0x{activeFeature.id.toUpperCase()}</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">{activeFeature.visualData.label}</span>
                  <span className="text-white">{activeFeature.visualData.status}</span>
                </div>
                
                {/* Progress / Value Bar */}
                <div className="relative h-1.5 bg-slate-800 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: "100%" }}
                     transition={{ duration: 1.5, ease: "circOut" }}
                     className={`absolute top-0 left-0 h-full ${theme.bgSoft}`} 
                     style={{ backgroundColor: activeFeature.color === 'indigo' ? '#818cf8' : activeFeature.color === 'cyan' ? '#22d3ee' : '#60a5fa' }} // Fallback inline style if bgSoft class fails
                   />
                </div>
                
                <div className="flex justify-end pt-1">
                  <span className={`${theme.text} font-bold`}>{activeFeature.visualData.value}</span>
                </div>
              </div>
            </div>

            {/* GDPR Badge */}
             <div className={`mt-4 flex justify-center transition-opacity duration-300 ${activeFeature.id === 'privacy' ? 'opacity-100' : 'opacity-0'}`}>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-wide shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                  <Shield size={10} /> {t('trustSecurity.monitor.gdpr')}
                </div>
             </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};



export default function TrustSecurity() {
  const { t } = useTranslation('landing');
  const [activeIndex, setActiveIndex] = useState(0);

  const SECURITY_FEATURES = getFeatures(t);

  // Auto-cycle through the 3 states
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SECURITY_FEATURES.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-24 bg-slate-950 overflow-hidden">
      
      {/* 2. BACKGROUND GRID (Same as Hero) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 3. BACKGROUND AMBIENCE (Glows) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          
          {/* 4. THE PULSING BADGE */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
             </span>
             <span>{t('trustSecurity.badge')}</span>
          </div>

          {/* 5. UPDATED TITLE */}
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
             {t('trustSecurity.title')} <br className="hidden md:block" />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
               {t('trustSecurity.titleHighlight')}
             </span>
          </h2>
          
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            {t('trustSecurity.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT: Feature Cards (Interactive) */}
          <div className="space-y-4">
            {SECURITY_FEATURES.map((feature, index) => {
              const isActive = index === activeIndex;
              const Icon = feature.icon;
              
              return (
                <div
                  key={feature.id}
                  onClick={() => setActiveIndex(index)}
                  className={`group cursor-pointer relative p-6 rounded-xl border transition-all duration-300 ease-out
                    ${isActive 
                      ? 'bg-slate-900 border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.15)]' 
                      : 'bg-slate-900/40 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700'
                    }
                  `}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon Box */}
                    <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300
                      ${isActive ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500 group-hover:text-slate-300'}
                    `}>
                      <Icon size={20} />
                    </div>

                    {/* Text Content */}
                    <div className="flex-1">
                      <h3 className={`text-lg font-semibold mb-1 transition-colors ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 text-sm mb-2">
                        {feature.description}
                      </p>
                      
                      {/* Expanded Detail (Only visible when active or hovering) */}
                      <div className={`overflow-hidden transition-all duration-300 ${isActive ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <p className="text-xs font-mono text-indigo-300/80 pt-2 flex items-center gap-2">
                            <CheckCircle size={12} /> {feature.detail}
                          </p>
                      </div>
                    </div>

                    {/* Active Indicator Arrow */}
                    <div className={`absolute right-4 top-1/2 -translate-y-1/2 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,1)]" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Visual Monitor */}
          <div className="relative">
              <SecurityMonitor activeIndex={activeIndex} />
              
              {/* Decorative connection lines behind */}
              <div className="absolute top-1/2 -left-8 w-8 h-[1px] bg-gradient-to-r from-transparent to-slate-700 hidden lg:block" />
          </div>

        </div>
      </div>
    </section>
  );
}