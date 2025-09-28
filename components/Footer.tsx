"use client";
import { FaFacebook, FaInstagram, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import AceKyaLogo from "./AceKyaLogo";
import { useTranslation } from "react-i18next";
import { COMPANY_NAME } from '@/app/core/constants';

export default function Footer() {
  const { t } = useTranslation('landing');
  
  return (
    <footer className="w-full bg-white border-t py-8 mt-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <AceKyaLogo/>
        </div>
        <div className="flex gap-6 text-gray-600 text-sm">
          <Link href="/about" className="hover:text-blue-600">{t('footer.about')}</Link>
          <Link href="/blog" className="hover:text-blue-600">{t('footer.blog')}</Link>
          <Link href="/privacy" className="hover:text-blue-600">{t('footer.privacy')}</Link>
          <Link href="/terms" className="hover:text-blue-600">{t('footer.terms')}</Link>
        </div>
        <div className="flex gap-4 text-blue-600 text-xl">
          {/* <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a> */}
          {/* <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a> */}
          <a href=""></a>
          <a href=""></a>
          <a href=""></a><a href=""></a><a href=""></a><a href=""></a><a href=""></a>
        </div> 
      </div>
      <div className="text-center text-gray-400 text-xs mt-4">&copy; {new Date().getFullYear()} {COMPANY_NAME}. {t('footer.allRightsReserved')}.</div>
    </footer>
  );
} 