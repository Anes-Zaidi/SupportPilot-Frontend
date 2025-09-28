"use client";
import { useTranslation } from "react-i18next";
import { FaCreditCard} from "react-icons/fa";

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
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium ${className}`}>
        <FaCreditCard className="w-3 h-3" />
        <span>{t('badges.noCreditCardCompact', 'No Credit Card Required')}</span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200 ${className}`}>
      <div className="flex items-center gap-2">
        <FaCreditCard className="w-4 h-4" />
        <span>{t('badges.noCreditCard', 'No Credit Card Required')}</span>
      </div>
      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
      <span className="text-gray-600 text-xs">
        {t('badges.startInstantly', 'Start Instantly')}
      </span>
    </div>
  );
}
