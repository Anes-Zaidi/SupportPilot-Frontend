import React from 'react';
import Link from 'next/link';
import { FaEnvelope, FaRocket } from 'react-icons/fa';

interface BottomCTAProps {
  title: string;
  description: string;
  primaryButton: {
    text: string;
    href: string;
    icon?: React.ReactNode;
    variant?: 'email' | 'link';
  };
  secondaryButton: {
    text: string;
    href: string;
    icon?: React.ReactNode;
    variant?: 'email' | 'link';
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
  const primaryButtonContent = primaryButton.variant === 'email' ? (
    <a 
      href={primaryButton.href}
      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-cyan-600 rounded-xl font-semibold hover:bg-cyan-50 transition-colors"
    >
      {primaryButton.icon || <FaEnvelope className="w-4 h-4" />}
      {primaryButton.text}
    </a>
  ) : (
    <Link 
      href={primaryButton.href}
      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-cyan-600 rounded-xl font-semibold hover:bg-cyan-50 transition-colors"
    >
      {primaryButton.icon || <FaRocket className="w-4 h-4" />}
      {primaryButton.text}
    </Link>
  );

  return (
    <div className={`mt-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-8 text-center text-white ${className}`}>
      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>
      <p className="text-green-100 mb-6 max-w-2xl mx-auto">
        {description}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {primaryButtonContent}
        {secondaryButton.variant === 'email' ? (
          <a 
            href={secondaryButton.href}
            className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-cyan-600 transition-colors"
          >
            {secondaryButton.icon || <FaRocket className="w-4 h-4" />}
            {secondaryButton.text}
          </a>
        ) : (
          <Link 
            href={secondaryButton.href}
            className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-cyan-600 transition-colors"
          >
            {secondaryButton.icon || <FaRocket className="w-4 h-4" />}
            {secondaryButton.text}
          </Link>
        )}
      </div>
    </div>
  );
}
