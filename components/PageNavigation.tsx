import React from 'react';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import AceKyaLogo from './AceKyaLogo';
import { getStyles } from '@/app/core/constants';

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
  const {
    containerStyles,
    titleTextStyles,
    titleStyles,
    separatorStyles,
    subtitleStyles,
    backButtonStyles
  } = getStyles(variant, className)

  return (
    <div className={containerStyles}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          {showLogo && <AceKyaLogo variant={variant} />}
          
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
