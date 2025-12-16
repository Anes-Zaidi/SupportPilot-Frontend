"use client";
import React from "react";
import {
  Database,
  Zap,
  GitBranch,
  Bot,
  CheckCircle2,
  XCircle,
  Cpu
} from "lucide-react";
import { useTranslation } from 'react-i18next';
import Badge from "./Badge";

export default function ComparisonSection() {
  const { t } = useTranslation('landing');

  const COMPARISON_DATA = [
    {
      id: "dataAccess",
      feature: t("comparison.rows.dataAccess.feature"),
      generic: t("comparison.rows.dataAccess.generic"),
      pilot: t("comparison.rows.dataAccess.pilot"),
      icon: Database
    },
    {
      id: "actionCapability",
      feature: t("comparison.rows.actionCapability.feature"),
      generic: t("comparison.rows.actionCapability.generic"),
      pilot: t("comparison.rows.actionCapability.pilot"),
      icon: Zap
    },
    {
      id: "logicControl",
      feature: t("comparison.rows.logicControl.feature"),
      generic: t("comparison.rows.logicControl.generic"),
      pilot: t("comparison.rows.logicControl.pilot"),
      icon: GitBranch
    }
  ];

  return (
    <section className="relative w-full py-24 bg-slate-950 overflow-hidden">
      {/* Background Gradients for Enterprise feel */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-900/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-900/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <Badge title={t('comparison.badge', 'What makes your Copilot different')} />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            {t("comparison.title")} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
               {t("comparison.titleHighlight")}
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            {t("comparison.subtitle")}
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* LEFT: Standard Chatbots (The "Old" Way) */}
          <div className="group relative bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 transition-all duration-300 hover:border-slate-700">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-6">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-200">Standard Chatbots</h3>
                <p className="text-sm text-slate-500 font-medium">Text-based Generation</p>
              </div>
            </div>

            {/* List */}
            <ul className="space-y-8">
              {COMPARISON_DATA.map((item, index) => (
                <li key={`generic-${index}`} className="flex items-start gap-4 opacity-70 group-hover:opacity-100 transition-opacity">
                  <div className="mt-1 shrink-0">
                    <XCircle className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <span className="block text-slate-300 font-semibold text-lg leading-tight">
                        {item.generic}
                    </span>
                    <span className="text-xs text-slate-500 mt-1.5 block uppercase tracking-wider font-mono">
                        {item.feature}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: SupportPilot (The "New" Way) */}
          <div className="relative bg-gradient-to-b from-indigo-950/30 to-slate-900/30 backdrop-blur-md border border-indigo-500/30 rounded-2xl p-8 shadow-[0_0_50px_rgba(79,70,229,0.15)]">
            {/* Active Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
            
            {/* Top Highlight Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-50" />

            {/* Header */}
            <div className="relative flex items-center gap-4 mb-8 border-b border-indigo-500/20 pb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30 ring-1 ring-white/20">
                <Zap size={24} fill="currentColor" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">SupportPilot Agents</h3>
                <p className="text-sm text-indigo-300 font-medium">Programmable Workforce</p>
              </div>
            </div>

            {/* List */}
            <ul className="relative space-y-8">
              {COMPARISON_DATA.map((item, index) => (
                <li key={`pilot-${index}`} className="flex items-start gap-4">
                  <div className="mt-1 shrink-0 relative">
                    <div className="absolute inset-0 bg-emerald-500 blur-[8px] opacity-40 rounded-full animate-pulse"></div>
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 relative z-10" />
                  </div>
                  <div>
                    <span className="block text-white font-bold text-lg leading-tight">
                        {item.pilot}
                    </span>
                    <span className="text-xs text-indigo-300/60 mt-1.5 block uppercase tracking-wider font-mono">
                        {item.feature}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}