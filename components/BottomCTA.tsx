import React from 'react';
import Link from 'next/link';
import { Mail, Rocket, ArrowRight } from 'lucide-react';

interface BottomCTAProps {
  title: string;
  description: string;
  primaryButton: {
    text: string;
    href: string;
    icon?: React.ReactNode;
    variant?: 'email' | 'link' | 'outline';
  };
  secondaryButton: {
    text: string;
    href: string;
    icon?: React.ReactNode;
    variant?: 'email' | 'link' | 'outline';
  };
  className?: string;
}

export default function BottomCTA({
  title,
  description,
  primaryButton,
  secondaryButton,
  className = ''
}: BottomCTAProps) {

  // Helper to determine button styles based on hierarchy, not just the variant prop
  const getButtonStyles = (isPrimary: boolean) => {
    if (isPrimary) {
      return "bg-indigo-600 text-white hover:bg-indigo-500 border border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]";
    }
    return "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 hover:text-white";
  };

  const renderButton = (btnProps: typeof primaryButton, isPrimary: boolean) => {
    const styles = `inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-200 ${getButtonStyles(isPrimary)}`;
    const Icon = btnProps.icon || (btnProps.variant === 'email' ? <Mail className="w-4 h-4" /> : <Rocket className="w-4 h-4" />);

    if (btnProps.variant === 'email' || btnProps.href.startsWith('mailto:')) {
      return (
        <a href={btnProps.href} className={styles}>
          {Icon}
          {btnProps.text}
        </a>
      );
    }

    return (
      <Link href={btnProps.href} className={styles}>
        {Icon}
        {btnProps.text}
      </Link>
    );
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 md:p-16 text-center ${className}`}>
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-50" />
      
      {/* Central Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
          {title}
        </h3>
        
        <p className="text-slate-400 mb-10 text-lg leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {renderButton(primaryButton, true)}
          {renderButton(secondaryButton, false)}
        </div>
      </div>
    </div>
  );
}