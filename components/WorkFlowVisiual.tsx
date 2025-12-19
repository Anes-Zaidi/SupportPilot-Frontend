import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, CheckCircle2 } from "lucide-react";

export const themeColorsMap = {
  indigo: { border: 'border-indigo-500/30', bgSoft: 'bg-indigo-500/10', text: 'text-indigo-400', fill: '#818cf8', bgSolid: 'bg-indigo-500' },
  cyan:   { border: 'border-cyan-500/30',   bgSoft: 'bg-cyan-500/10',   text: 'text-cyan-400',   fill: '#22d3ee', bgSolid: 'bg-cyan-500' },
  emerald:{ border: 'border-emerald-500/30', bgSoft: 'bg-emerald-500/10', text: 'text-emerald-400', fill: '#34d399', bgSolid: 'bg-emerald-500' },
  violet: { border: 'border-violet-500/30',  bgSoft: 'bg-violet-500/10',  text: 'text-violet-400',  fill: '#a78bfa', bgSolid: 'bg-violet-500' },
  amber:  { border: 'border-amber-500/30',   bgSoft: 'bg-amber-500/10',   text: 'text-amber-400',   fill: '#fbbf24', bgSolid: 'bg-amber-500' },
};

const WorkflowVisual = ({ scenarios }: { scenarios: any[] }) => {
  const { t } = useTranslation('hero');
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentScenario = scenarios[currentIndex];
  // Safe type casting for theme
  const themeKey = currentScenario.themeColor as keyof typeof themeColorsMap;
  const theme = themeColorsMap[themeKey] || themeColorsMap.indigo;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % scenarios.length);
    }, 6000); // Cycle every 6 seconds
    return () => clearInterval(interval);
  }, [scenarios.length]);

  return (
    <div className="relative h-[480px]  md:h-[450px] w-full max-w-lg mx-auto bg-slate-950/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-md shadow-2xl overflow-hidden font-sans select-none">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentScenario.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="relative w-full h-full"
        >

          {/* 1. REAL USER CARD (Top Left) */}
          <motion.div 
            initial={{ opacity: 0, y: -20, x: -5 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="absolute top-6 left-2 z-20"
          >
             <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                  {currentScenario.initials}
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {currentScenario.user}
                </div>
             </div>
             
             {/* Chat Bubble */}
             <div className="bg-slate-800 border border-slate-700 p-3 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-sm text-slate-200 shadow-lg max-w-[260px]">
                 {currentScenario.query}
             </div>
          </motion.div>

          {/* 2. ACTION SIMULATION NODE (Center) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className={`absolute top-[150px] left-[60px] w-64 bg-slate-900/90 border ${theme.border} rounded-xl p-4 shadow-[0_0_30px_rgba(0,0,0,0.3)] z-20 backdrop-blur-xl`}
          >
            {/* Technical Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
              <div className={`text-[10px] ${theme.text} font-mono font-bold flex items-center gap-1.5`}>
                <currentScenario.actionIcon size={12} /> 
                {currentScenario.method} 
                <span className="opacity-70 truncate max-w-[100px]">{currentScenario.endpoint}</span>
              </div>
              <div className="flex gap-1">
                 <div className={`w-1.5 h-1.5 rounded-full ${theme.bgSolid} animate-pulse`}></div>
              </div>
            </div>

            {/* Visual Action Render */}
            <div className="min-h-[60px] flex items-center justify-center">
               {currentScenario.visual(theme.text)}
            </div>

            {/* Execution Badge */}
            <motion.div 
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "100%" }}
              transition={{ delay: 1.8, duration: 0.5 }}
              className={`absolute bottom-0 left-0 h-0.5 ${theme.bgSolid}`}
            />
            
            {/* Label */}
            <div className="absolute -top-3 right-4 bg-slate-950 text-[9px] text-slate-500 px-2 py-0.5 rounded border border-slate-800 uppercase tracking-wider">
              {t('visual.executing', 'Executing')}
            </div>
          </motion.div>

          {/* 3. AI RESPONSE */}
          <motion.div 
            initial={{ opacity: 0, y: 25, x: 5 }}
            animate={{ opacity: 1, y: 5, x: 0 }}
            transition={{ duration: 0.5, delay: 2.5 }}
            className="absolute bottom-5 right-2 flex flex-col items-end z-20 max-w-[280px]"
          >
             <div className="flex items-center gap-2 mb-2">
               <span className="text-xs text-slate-400 font-medium">{t('visual.copilot', 'Copilot')}</span>
               <div className={`w-6 h-6 rounded-lg ${theme.bgSolid} flex items-center justify-center text-white shadow-lg shadow-${theme.text}/20`}>
                 <MessageSquare size={12} />
               </div>
             </div>
             
             <div className={`bg-white border border-slate-200 p-3 rounded-tl-2xl rounded-bl-2xl rounded-br-2xl text-sm text-slate-800 shadow-xl ${theme.bgSoft}`}>
                <div className="flex items-start gap-2">
                   <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${theme.text.replace('text', 'text-slate-900')}`} />
                   <span>{currentScenario.response}</span>
                </div>
             </div>
          </motion.div>

          {/* 4. CONNECTING LINES */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
            {/* Path: User -> Action */}
            <motion.path 
               d="M 120 80 C 120 120, 160 120, 190 150"
               fill="none" stroke={theme.fill} strokeWidth="2" strokeDasharray="4,4" strokeOpacity="0.3"
               initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}
            />
            {/* Path: Action -> Response */}
            <motion.path 
            className={"hidden md:block"}
               d="M 280 260 C 280 300, 320 300, 350 350"
               fill="none" stroke={theme.fill} strokeWidth="2" strokeDasharray="4,4" strokeOpacity="0.3"
               initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 2.2, duration: 0.5 }}
            />
            
            {/* Moving Particles */}
            <motion.circle r="3" fill={theme.fill}
               initial={{ opacity: 0 }} animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 0] }}
               transition={{ delay: 0.8, duration: 1, ease: "linear" }}
               style={{ offsetPath: 'path("M 120 80 C 120 120, 160 120, 190 150")' }}
            />
            <motion.circle r="3" fill={theme.fill}
               initial={{ opacity: 0 }} animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 0] }}
               transition={{ delay: 2.3, duration: 1, ease: "linear" }}
               style={{ offsetPath: 'path("M 280 260 C 280 300, 320 300, 350 350")' }}
            />
          </svg>

        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default WorkflowVisual;