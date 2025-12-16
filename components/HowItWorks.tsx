"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  Bot, 
  BookOpen, 
  Code, 
  ChevronDown,
  ChevronUp,
  Settings,
  FileText,
  Globe,
  CheckCircle2,
  Sparkles,
  Workflow,   
  Zap,        
  GitBranch   
} from 'lucide-react';
import { themeColorsMap } from './Hero';

const getTheme = (color: string) => {
  return themeColorsMap[color as keyof typeof themeColorsMap] || themeColorsMap.indigo;
};
const StepCard = ({ step, isActive, onClick }: { step: any, isActive: boolean, onClick: () => void }) => {
  const theme = getTheme(step.color);
  const [isExpanded, setIsExpanded] = useState(false);
  const { t } = useTranslation('landing');

  // Auto-expand if the card becomes active via the parent timer
  useEffect(() => {
    if (isActive) setIsExpanded(true);
  }, [isActive]);

  return (
    <motion.div
      layout
      onClick={() => { onClick(); setIsExpanded(!isExpanded); }}
      className={`relative z-10 h-full cursor-pointer transition-all duration-500
        ${isActive ? 'scale-105' : 'scale-100 opacity-70 hover:opacity-100'}
      `}
    >
      <div className={`
        h-full bg-slate-900/80 backdrop-blur-md border rounded-2xl p-6 overflow-hidden
        transition-colors duration-500 flex flex-col
        ${isActive ? `${theme.border} shadow-[0_0_30px_rgba(0,0,0,0.2)]` : 'border-slate-800 hover:border-slate-700'}
      `}>
        
        {/* Active Glow Gradient Background */}
        <div className={`absolute inset-0 opacity-10 bg-gradient-to-br from-${step.color}-500 to-transparent transition-opacity duration-500 ${isActive ? 'opacity-20' : 'opacity-0'}`} />

        {/* Header */}
        <div className="relative flex items-start gap-4 mb-4">
          {/* Icon Box */}
          <div className={`
            w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-500
            ${isActive ? `${theme.bgSoft} ${theme.border} ${theme.text}` : 'bg-slate-800 border-slate-700 text-slate-500'}
          `}>
            <step.icon size={22} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[10px] font-mono uppercase tracking-wider ${isActive ? theme.text : 'text-slate-500'}`}>
                {t('howItWorks.ui.step_prefix')}{step.id}
              </span>
              {isActive && (
                <span className="flex h-2 w-2 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.fill}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${theme.bgSoft}`}></span>
                </span>
              )}
            </div>
            <h3 className={`text-lg font-bold truncate transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-300'}`}>
              {step.title}
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
              {step.description}
            </p>
          </div>
        </div>

        {/* Toggle Button */}
        <div className={`mt-auto flex items-center justify-between pt-3 border-t border-slate-800/50 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
           <span className="text-[10px] font-mono text-slate-500">
             {isExpanded ? t('howItWorks.ui.hide_specs') : t('howItWorks.ui.view_specs')}
           </span>
           {isExpanded ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
        </div>

        {/* Expandable "Terminal" Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="mt-3 space-y-2">
                {step.details.map((detail: any, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`flex items-center gap-3 p-2 rounded-lg border border-slate-800/50 bg-slate-950/30 ${theme.bgSoft}`}
                  >
                    <div className={`${theme.text}`}>
                      {detail.icon}
                    </div>
                    <div className="flex flex-col">
                       <span className={`text-[11px] font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>{detail.label}</span>
                       <span className="text-[9px] text-slate-500 font-mono">{detail.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};

// --- BACKGROUND PIPELINE (SVG ANIMATION) ---
// Updated coordinates for 4 columns
const PipelineConnector = ({ activeStep }: { activeStep: number }) => {
  return (
    <div className="absolute top-[16%] left-0 w-full h-20 hidden xl:block z-0 pointer-events-none">
      <svg className="w-full h-full" preserveAspectRatio="none">
        {/* Base Line */}
        <line x1="12%" y1="50%" x2="88%" y2="50%" stroke="#1e293b" strokeWidth="2" strokeDasharray="6 6" />
        
        {/* Animated Active Line */}
        <motion.line 
          x1="12%" 
          y1="50%" 
          x2={activeStep === 0 ? "12%" : activeStep === 1 ? "38%" : activeStep === 2 ? "63%" : "88%"} 
          y2="50%" 
          stroke="url(#gradient-line)" 
          strokeWidth="2"
          initial={false}
          animate={{ x2: activeStep === 0 ? "12%" : activeStep === 1 ? "38%" : activeStep === 2 ? "63%" : "88%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
        <defs>
          <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};


// --- MAIN COMPONENT ---
export default function HowItWorks() {
  const { t } = useTranslation('landing');
  const [activeStep, setActiveStep] = useState(0);

  const STEPS = [
    {
      id: 1,
      title: t('howItWorks.steps.1.title'),
      description: t('howItWorks.steps.1.description'),
      icon: Bot,
      color: "indigo",
      details: [
        { icon: <Bot size={14} />, label: t('howItWorks.steps.1.details.identity'), desc: t('howItWorks.steps.1.details.identityDesc') },
        { icon: <Settings size={14} />, label: t('howItWorks.steps.1.details.config'), desc: t('howItWorks.steps.1.details.configDesc') },
        { icon: <Sparkles size={14} />, label: t('howItWorks.steps.1.details.prompt'), desc: t('howItWorks.steps.1.details.promptDesc') }
      ]
    },
    {
      id: 2,
      title: t('howItWorks.steps.2.title'),
      description: t('howItWorks.steps.2.description'),
      icon: BookOpen,
      color: "cyan",
      details: [
        { icon: <FileText size={14} />, label: t('howItWorks.steps.2.details.faqs'), desc: t('howItWorks.steps.2.details.faqsDesc') },
        { icon: <BookOpen size={14} />, label: t('howItWorks.steps.2.details.documents'), desc: t('howItWorks.steps.2.details.documentsDesc') },
        { icon: <Globe size={14} />, label: t('howItWorks.steps.2.details.crawl'), desc: t('howItWorks.steps.2.details.crawlDesc') }
      ]
    },
    {
      id: 3,
      title: t('howItWorks.steps.3.title'),
      description: t('howItWorks.steps.3.description'),
      icon: Workflow,
      color: "violet",
      details: [
        { icon: <Zap size={14} />, label: t('howItWorks.steps.3.details.actions'), desc: t('howItWorks.steps.3.details.actionsDesc') },
        { icon: <GitBranch size={14} />, label: t('howItWorks.steps.3.details.flows'), desc: t('howItWorks.steps.3.details.flowsDesc') },
        { icon: <Settings size={14} />, label: t('howItWorks.steps.3.details.triggers'), desc: t('howItWorks.steps.3.details.triggersDesc') }
      ]
    },
    {
      id: 4,
      title: t('howItWorks.steps.4.title'),
      description: t('howItWorks.steps.4.description'),
      icon: Code,
      color: "blue",
      details: [
        { icon: <Code size={14} />, label: t('howItWorks.steps.4.details.apiKeys'), desc: t('howItWorks.steps.4.details.apiKeysDesc') },
        { icon: <Globe size={14} />, label: t('howItWorks.steps.4.details.channels'), desc: t('howItWorks.steps.4.details.channelsDesc') },
        { icon: <CheckCircle2 size={14} />, label: t('howItWorks.steps.4.details.launch'), desc: t('howItWorks.steps.4.details.launchDesc') }
      ]
    }
  ];

  // Auto-cycle steps
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, []); // eslint-disable-next-line react-hooks/exhaustive-deps

  return (
    <section className="relative w-full py-24 bg-slate-950 overflow-hidden" id="how-it-works">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px]" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>{t('howItWorks.badge')}</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('howItWorks.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">{t('howItWorks.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        {/* The Pipeline Visual (Desktop Only) */}
        <PipelineConnector activeStep={activeStep} />

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {STEPS.map((step, index) => (
            <StepCard 
              key={step.id} 
              step={step} 
              isActive={index === activeStep}
              onClick={() => setActiveStep(index)}
            />
          ))}
        </div>

        {/* Mobile Arrow Indicator */}
        <div className="flex justify-center mt-8 xl:hidden">
          <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-slate-500"
          >
            <ChevronDown size={24} />
          </motion.div>
        </div>

      </div>
    </section>
  );
}