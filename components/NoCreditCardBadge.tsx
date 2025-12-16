"use client";
import { useTranslation } from "react-i18next";
import { CreditCard, CheckCircle2 } from "lucide-react";

interface NoCreditCardBadgeProps {
  className?: string;
  variant?: "default" | "compact";
}

export default function NoCreditCardBadge({ 
  className = "", 
  variant = "default" 
}: NoCreditCardBadgeProps) {
  const { t } = useTranslation('landing');

  if (variant === "compact") {
    return (
      <div className={`
        inline-flex items-center gap-2 px-3 py-1.5 
        bg-emerald-500/10 border border-emerald-500/20 
        text-emerald-400 rounded-full text-xs font-medium 
        shadow-[0_0_10px_rgba(16,185,129,0.1)]
        backdrop-blur-sm
        ${className}
      `}>
        <CheckCircle2 size={12} />
        <span>{t('badges.noCreditCardCompact', 'No Credit Card Required')}</span>
      </div>
    );
  }

  return (
    <div className={`
      inline-flex items-center gap-3 px-4 py-2 
      bg-slate-900/80 border border-slate-700 
      text-slate-300 rounded-full text-sm font-medium 
      backdrop-blur-md shadow-sm
      ${className}
    `}>
      <div className="flex items-center gap-2 text-white">
        <CreditCard size={14} className="text-indigo-400" />
        <span>{t('badges.noCreditCard', 'No Credit Card Required')}</span>
      </div>
      
      {/* Separator Dot */}
      <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
      
      <span className="text-slate-500 text-xs font-mono uppercase tracking-wide">
        {t('badges.startInstantly', 'Instant Access')}
      </span>
    </div>
  );
}