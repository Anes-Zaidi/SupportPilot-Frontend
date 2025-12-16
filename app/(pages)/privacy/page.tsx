"use client";
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { 
  Shield, 
  Database, 
  Lock, 
  Globe, 
  Cookie, 
  Eye, 
  FileText, 
  Mail, 
  ArrowRight,
  CheckCircle2,
  Server
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { COMPANY_NAME } from '@/app/core/constants';
import AceKyaLogo from '@/components/AceKyaLogo';
import BottomCTA from '@/components/BottomCTA';

// --- DATA CONFIGURATION ---
const privacySections = [
  {
    id: 'overview',
    title: 'Privacy Overview',
    icon: Shield,
    content: `At ${COMPANY_NAME}, transparency is our core operating principle. This document outlines our data handling protocols, encryption standards, and your rights as a user.`
  },
  {
    id: 'data-collection',
    title: 'Data Collection Protocol',
    icon: Database,
    content: `We practice strict data minimization. We only collect essential telemetry and account data required for system operation:

- **Identity Data**: Name, email, and authentication tokens.
- **Telemetry**: Anonymized usage patterns to optimize system latency.
- **Conversation Logs**: Encrypted message payloads processed by our AI (ephemeral storage).
- **Device Fingerprints**: IP address and browser agents for security auditing.`
  },
  {
    id: 'data-usage',
    title: 'Usage Logic',
    icon: Server,
    content: `Data is processed strictly for the following execution paths:

- **Core Functionality**: Routing messages through LLM endpoints.
- **System Integrity**: Fraud detection and rate limiting.
- **Optimization**: Training local models (only with explicit opt-in).
- **Communication**: Critical system alerts and security notifications.`
  },
  {
    id: 'data-protection',
    title: 'Security Architecture',
    icon: Lock,
    content: `Our infrastructure is built on a Zero-Trust architecture:

- **Encryption**: AES-256 for data at rest; TLS 1.3 for data in transit.
- **Access Control**: Role-Based Access Control (RBAC) with mandatory MFA for all staff.
- **Auditing**: Continuous automated security scanning and penetration testing.
- **Isolation**: Customer data is logically isolated in multi-tenant databases.`
  },
  {
    id: 'data-sharing',
    title: 'Third-Party Interconnects',
    icon: Globe,
    content: `**WE DO NOT SELL DATA.** Data is only transmitted to verified upstream providers required for service delivery:

- **LLM Providers**: OpenAI / Anthropic / Google (via enterprise agreements with zero-retention).
- **Infrastructure**: AWS.
- **Legal Compliance**: Only when compelled by a valid court order.`
  },
  {
    id: 'cookies',
    title: 'Cookie Policy',
    icon: Cookie,
    content: `We utilize local storage and secure cookies for session management:

- **Essential**: Session tokens and CSRF protection.
- **Analytics**: Anonymized performance metrics (can be disabled).
- **Preferences**: UI state and theme settings.`
  },
  {
    id: 'your-rights',
    title: 'User Sovereignty',
    icon: Eye,
    content: `You maintain full sovereignty over your data stack:

- **Right to Audit**: Request a dump of all data associated with your ID.
- **Right to Erasure**: Request total deletion of account and logs ("Right to be forgotten").
- **Right to Rectification**: Correct system records.
- **Export**: Download data in standard JSON/CSV formats.`
  },
  {
    id: 'contact',
    title: 'Security Contact',
    icon: Mail,
    content: `For security disclosures or privacy concerns:
  
**Channel**: support@supportpilot.cc  
**SLA**: Critical security tickets are addressed within 24 hours.`
  }
];

export default function PrivacyPage() {
  const [activeSection, setActiveSection] = useState('overview');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Scroll Spy Logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = privacySections.map(section => ({
        id: section.id,
        element: document.getElementById(section.id),
      }));

      const scrollPosition = window.scrollY + 150; 

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Head>
        <title>Privacy Policy - {COMPANY_NAME} | Security Architecture</title>
        <meta name="description" content="Technical overview of our data protection standards and privacy protocols." />
      </Head>

      <div className="min-h-screen bg-slate-950 font-sans text-slate-400 selection:bg-indigo-500/30">
        
        {/* GLOBAL BACKGROUNDS */}
        <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
        
        <div className="flex flex-col lg:flex-row min-h-screen relative z-10">
          
          {/* --- LEFT SIDEBAR (Navigation) --- */}
          <div className="hidden lg:flex lg:w-80 xl:w-96 fixed left-0 top-0 h-screen flex-col border-r border-slate-800 bg-slate-950/50 backdrop-blur-md">
            
            {/* Header */}
            <div className="p-8 border-b border-slate-800">
              <AceKyaLogo variant='dark'/>
              <div className="mt-6">
                <div className="text-xs font-mono text-indigo-400 mb-1">DOCUMENT_ID: PRIV-2025</div>
                <h1 className="text-2xl font-bold text-white">Privacy Protocols</h1>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto p-6 space-y-1 custom-scrollbar">
              {privacySections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all duration-200 group
                      ${isActive 
                        ? 'bg-indigo-500/10 text-white border border-indigo-500/20' 
                        : 'text-slate-500 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                      }
                    `}
                  >
                    <Icon size={16} className={isActive ? 'text-indigo-400' : 'text-slate-600 group-hover:text-slate-400'} />
                    <span className="font-medium">{section.title}</span>
                    {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,1)]" />}
                  </button>
                );
              })}
            </nav>

            {/* Progress Bar */}
            <div className="p-6 border-t border-slate-800 bg-slate-900/30">
              <div className="flex justify-between text-[10px] uppercase tracking-wider text-slate-500 mb-2">
                <span>Reading Progress</span>
                <span>{Math.round(((privacySections.findIndex(s => s.id === activeSection) + 1) / privacySections.length) * 100)}%</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-300 ease-out"
                  style={{ width: `${((privacySections.findIndex(s => s.id === activeSection) + 1) / privacySections.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* --- RIGHT CONTENT --- */}
          <div className="flex-1 lg:pl-80 xl:pl-96">
            
            {/* Mobile Header */}
            <div className="lg:hidden p-6 border-b border-slate-800 bg-slate-950 flex items-center justify-between sticky top-0 z-50">
               <AceKyaLogo variant='dark'/>
               <div className="text-xs font-mono text-slate-500">PRIVACY_POLICY</div>
            </div>

            <div className="max-w-4xl mx-auto p-6 lg:p-16">
              
              {/* Intro Card */}
              <div className="mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium mb-6 font-mono">
                  <Shield size={12} />
                  <span>STATUS: ENFORCED</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  Data Governance <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                    & Security Standards
                  </span>
                </h2>
                
                <p className="text-lg text-slate-400 leading-relaxed mb-8">
                  We believe privacy should be engineered into the core, not added as an afterthought. 
                  Below is the technical specification of how we handle your digital assets.
                </p>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {[
                     { label: "Encryption", value: "AES-256", icon: Lock },
                     // { label: "Compliance", value: "GDPR/SOC2", icon: FileText },
                     { label: "Data Sale", value: "Strictly Prohibited", icon: CheckCircle2 },
                     { label: "Retention", value: "User Defined", icon: Database },
                   ].map((stat, i) => (
                     <div key={i} className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                        <stat.icon className="w-5 h-5 text-indigo-500 mb-2" />
                        <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
                        <div className="text-sm font-bold text-white">{stat.value}</div>
                     </div>
                   ))}
                </div>
              </div>

              {/* Main Content Sections */}
              <div className="space-y-12">
                {privacySections.map((section) => (
                  <div 
                    key={section.id} 
                    id={section.id} 
                    className={`scroll-mt-32 transition-opacity duration-500 ${activeSection === section.id ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                       <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 text-indigo-400">
                          <section.icon size={24} />
                       </div>
                       <h3 className="text-2xl font-bold text-white mt-1">
                         {section.title}
                       </h3>
                    </div>
                    
                    <div className="pl-14 prose prose-invert prose-p:text-slate-400 prose-headings:text-white prose-li:text-slate-400 prose-strong:text-white max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {section.content}
                      </ReactMarkdown>
                    </div>
                    
                    <div className="ml-14 mt-8 h-px bg-slate-800 w-full" />
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="mt-20">
                <BottomCTA
                  title="Compliance Question?"
                  description="Our Data Protection Officer (DPO) is available for specific inquiries regarding your organization's compliance needs."
                  primaryButton={{
                    text: "Contact Privacy Team",
                    href: "mailto:support@supportpilot.cc",
                    icon: <Mail className="w-4 h-4" />,
                    variant: "email" 
                  }}
                  secondaryButton={{
                    text: "Return to Console",
                    href: "/signup",
                    icon: <ArrowRight className="w-4 h-4" />
                  }}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}