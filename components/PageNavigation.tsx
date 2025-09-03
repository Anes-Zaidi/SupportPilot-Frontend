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
}

export default function PageNavigation({
  title,
  subtitle,
  backUrl,
  backText,
  showLogo = true,
  className = ''
}: PageNavigationProps) {
  return (
    <div className={`bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm ${className}`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          {showLogo && <AceKyaLogo size="md" />}
          
          {/* Page Info */}
          {title && (
            <div className="hidden md:flex items-center gap-2 text-gray-600">
              <span className="text-sm font-medium">{title}</span>
              {subtitle && (
                <>
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <span className="text-sm">{subtitle}</span>
                </>
              )}
            </div>
          )}
          
          {/* Back Button */}
          <Link 
            href={backUrl}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors hover:bg-blue-50 px-3 py-2 rounded-lg"
          >
            <FaArrowLeft className="w-4 h-4" />
            <span>{backText}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
