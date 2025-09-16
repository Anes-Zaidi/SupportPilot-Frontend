"use client";
import { I18nextProvider } from "react-i18next";
import { useEffect } from "react";
import i18n from "../i18n";

export default function I18nProvider({ 
  children, 
  locale 
}: { 
  children: React.ReactNode;
  locale?: string;
}) {
  useEffect(() => {
    // Set language from URL or cookie
    const urlLocale = window.location.pathname.split('/')[1];
    const supportedLocales = ['en', 'fr', 'ar'];
    
    let currentLocale = locale || 'en';
    
    if (supportedLocales.includes(urlLocale)) {
      currentLocale = urlLocale;
    } else {
      // Check cookie
      const cookieLocale = document.cookie
        .split('; ')
        .find(row => row.startsWith('locale='))
        ?.split('=')[1];
      
      if (cookieLocale && supportedLocales.includes(cookieLocale)) {
        currentLocale = cookieLocale;
      }
    }
    
    if (i18n.language !== currentLocale) {
      i18n.changeLanguage(currentLocale);
    }

    // Update HTML attributes
    document.documentElement.lang = currentLocale;
    document.documentElement.dir = 'ltr';
  }, [locale]);

  // Listen for language changes
  useEffect(() => {
    const handleLanguageChange = (lng: string) => {
      document.documentElement.lang = lng;
      document.documentElement.dir ='ltr';
    };

    i18n.on('languageChanged', handleLanguageChange);
    
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
} 