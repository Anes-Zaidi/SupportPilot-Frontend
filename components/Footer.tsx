"use client";

import Link from "next/link";
import AceKyaLogo from "./AceKyaLogo";
import { useTranslation } from "react-i18next";
import { COMPANY_NAME } from '@/app/core/constants';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  MessageCircle, 
  Github,
  Globe,
  ArrowUpRight
} from "lucide-react";

export default function Footer() {
  const { t } = useTranslation('landing');
  const currentYear = new Date().getFullYear();

  // Social Media Links Configuration
  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/supportpilot", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com/company/supportpilot", label: "LinkedIn" },
    // Using MessageCircle as a clean alternative for WhatsApp in Lucide
  ];

  // Navigation Columns
  const footerSections = [
    {
      title: t('footer.columns.product.title', 'Product'),
      links: [
        { label: t('footer.columns.product.links.features', 'Features'), href: "/#features" },
        { label: t('footer.columns.product.links.pricing', 'Pricing'), href: "/#pricing" },
        // { label: t('footer.columns.product.links.integrations', 'Integrations'), href: "/integrations" },
        // { label: t('footer.columns.product.links.changelog', 'Changelog'), href: "/changelog" },
      ]
    },
    {
      title: t('footer.columns.company.title', 'Company'),
      links: [
        { label: t('footer.columns.company.links.about', 'About Us'), href: "/about" },
        { label: t('footer.columns.company.links.blog', 'Blog'), href: "/blog" },
        // { label: t('footer.columns.company.links.careers', 'Careers'), href: "/careers" },
        // { label: t('footer.columns.company.links.contact', 'Contact'), href: "/contact" },
      ]
    },
    {
      title: t('footer.columns.legal.title', 'Legal'),
      links: [
        { label: t('footer.columns.legal.links.privacy', 'Privacy Policy'), href: "/privacy" },
        { label: t('footer.columns.legal.links.terms', 'Terms of Service'), href: "/terms" },
        // { label: t('footer.columns.legal.links.security', 'Security'), href: "/security" },
        // { label: t('footer.columns.legal.links.cookies', 'Cookie Policy'), href: "/cookies" },
      ]
    }
  ];

  return (
    <footer className="relative w-full bg-slate-950 border-t border-slate-800 pt-20 pb-10 overflow-hidden font-sans">
      
      {/* 1. BACKGROUND GRID (Consistent with other sections) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* 2. AMBIENT GLOW */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          {/* Column 1: Brand & Description (Spans 2 columns on LG) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
               {/* Assuming AceKyaLogo can handle dark mode or is SVG */}
               <AceKyaLogo variant="dark" /> 
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              {t('footer.description', 'Building the next generation of AI-powered customer support. Automate effortlessly, scale instantly.')}
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all duration-200 group"
                >
                  <social.icon size={18} className="group-hover:scale-110 transition-transform duration-200" />
                </a>
              ))}
            </div>
          </div>

          {/* Columns 2-4: Navigation Links */}
          {footerSections.map((section, idx) => (
            <div key={idx} className="lg:col-span-1"> 
              <h4 className="text-white font-semibold mb-6">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link 
                      href={link.href}
                      className="text-slate-400 text-sm hover:text-indigo-400 transition-colors duration-200 flex items-center gap-1 group"
                    >
                      {link.label}
                      {/* Optional: subtle arrow on hover */}
                      <ArrowUpRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

           {/* Status Column */}
          <div className="lg:col-span-1">
            <h4 className="font-bold text-white mb-6">{t('footer.columns.status.title')}</h4>
            <div className="space-y-4">
               <div className="flex items-center gap-2">
                 <span className="relative flex h-2.5 w-2.5">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                 </span>
                 <span className="text-sm text-slate-300 font-medium">{t('footer.columns.status.operational')}</span>
               </div>
               
               <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
                 <div className="flex items-center gap-2 mb-2">
                   <Globe size={14} className="text-slate-500"/>
                   <span className="text-xs text-slate-500 font-mono">US-EAST-1</span>
                 </div>
                 <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full w-full bg-emerald-500/50"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Copyright & Extra */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} {COMPANY_NAME}. {t('footer.allRightsReserved')}
          </p>
          <div className="flex items-center gap-6">
             {/* Optional: Add extra links or language switcher here later */}
          </div>
        </div>

      </div>
    </footer>
  );
}