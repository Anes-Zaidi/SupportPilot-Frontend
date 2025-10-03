import React from 'react';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import AceKyaLogo from './AceKyaLogo';

interface PageNavigationProps {
  title?: string;
  subtitle?: string;
  backUrl: string;
  backText: string;
  showLogo?: boolean;
  className?: string;
  variant?: 'light' | 'dark';
}

export default function PageNavigation({
  title,
  subtitle,
  backUrl,
  backText,
  showLogo = true,
  className = '',
  variant = 'dark'
}: PageNavigationProps) {
  // Define styles based on variant
  const containerStyles = variant === 'dark' 
    ? `bg-slate-950/95 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50 shadow-sm ${className}`
    : `bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm ${className}`;

  const titleStyles = variant === 'dark'
    ? "hidden md:flex items-center gap-2 text-slate-400"
    : "hidden md:flex items-center gap-2 text-gray-600";

  const titleTextStyles = variant === 'dark'
    ? "text-sm font-medium text-white"
    : "text-sm font-medium text-gray-900";

  const subtitleStyles = variant === 'dark'
    ? "text-sm text-slate-400"
    : "text-sm text-gray-600";

  const separatorStyles = variant === 'dark'
    ? "w-1 h-1 bg-slate-500 rounded-full"
    : "w-1 h-1 bg-gray-400 rounded-full";

  const backButtonStyles = variant === 'dark'
    ? "inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors hover:bg-slate-800 px-3 py-2 rounded-lg"
    : "inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors hover:bg-blue-50 px-3 py-2 rounded-lg";

  return (
    <div className={containerStyles}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          {showLogo && <AceKyaLogo size="md" variant={variant} />}
          
          {/* Page Info */}
          {title && (
            <div className={titleStyles}>
              <span className={titleTextStyles}>{title}</span>
              {subtitle && (
                <>
                  <div className={separatorStyles}></div>
                  <span className={subtitleStyles}>{subtitle}</span>
                </>
              )}
            </div>
          )}
          
          {/* Back Button */}
          <Link 
            href={backUrl}
            className={backButtonStyles}
          >
            <FaArrowLeft className="w-4 h-4" />
            <span>{backText}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
