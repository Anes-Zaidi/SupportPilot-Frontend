"use client";
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { 
  Handshake, 
  Rocket, 
  Users, 
  CreditCard, 
  ShieldAlert, 
  Gavel, 
  AlertTriangle, 
  Mail, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  CheckCircle2,
  FileText,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { COMPANY_NAME } from '@/app/core/constants';
import AceKyaLogo from '@/components/AceKyaLogo';
import BottomCTA from '@/components/BottomCTA';

// --- DATA CONFIGURATION ---
const termsSections = [
  {
    id: 'overview',
    title: 'Terms Overview',
    icon: Handshake,
    content: `Welcome to ${COMPANY_NAME}! These terms constitute a legally binding agreement. We prioritize clarity and fairness:

- **Cancellation**: You may terminate service at any time with 30 days notice.
- **SLA**: We guarantee 99.9% uptime for core services.
- **Ownership**: You retain full intellectual property rights to your data.
- **Compliance**: Usage is subject to fair use and legal compliance standards.`
  },
  {
    id: 'service-description',
    title: 'Service Scope',
    icon: Rocket,
    content: `${COMPANY_NAME} provides an enterprise-grade AI automation platform:

- **Core Capabilities**: Autonomous customer service agents, multi-channel routing, and analytics.
- **Integration**: Secure connectors for CRMs, ERPs, and messaging platforms.
- **Availability**: 24/7 autonomous operation with redundant failover systems.`
  },
  {
    id: 'user-responsibilities',
    title: 'User Obligations',
    icon: Users,
    content: `To maintain system integrity, you agree to:

- **Security Hygiene**: Safeguard API keys and access tokens.
- **Access Control**: Limit account access to authorized personnel only.
- **Compliance**: Ensure your use of AI agents complies with local regulations (e.g., disclosing bot status).
- **Prohibited Use**: No spamming, reverse engineering, or load testing without authorization.`
  },
  {
    id: 'billing-payments',
    title: 'Billing & Payments',
    icon: CreditCard,
    content: `Our financial terms are structured for transparency:

- **Billing Cycle**: Subscriptions renew automatically on a monthly or annual basis.
- **Trial Period**: 14-day unrestricted access. No charge if cancelled before trial expiry.
- **Refund Policy**: 30-day satisfaction guarantee for initial purchases. Prorated refunds for annual terminations.
- **Rate Changes**: We provide 30-day advance notice for any pricing adjustments.`
  },
  {
    id: 'data-usage',
    title: 'Data Sovereignty',
    icon: ShieldAlert,
    content: `We operate on a principle of data stewardship, not ownership:

- **Your Rights**: You own all input data and generated outputs.
- **Processing**: We process data solely to execute your configured workflows.
- **Retention**: Data is purged 30 days post-termination unless a legal hold is required.
- **Security**: All data at rest is encrypted via AES-256.`
  },
  {
    id: 'service-availability',
    title: 'SLA & Uptime',
    icon: Clock,
    content: `We commit to high-availability standards:

- **Target Uptime**: 99.9% monthly uptime (excluding scheduled maintenance).
- **Maintenance**: Scheduled windows are announced 48 hours in advance.
- **Support**: Critical incident support is available 24/7 via email and dashboard.`
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    icon: Gavel,
    content: `IP rights are clearly delineated:

- **Platform IP**: ${COMPANY_NAME} retains all rights to the underlying software, models, and infrastructure.
- **User IP**: You retain all rights to your business data, customer lists, and brand assets.
- **Feedback**: Any feature suggestions provided may be implemented without compensation.`
  },
  {
    id: 'limitations',
    title: 'Liability & Disclaimers',
    icon: AlertTriangle,
    content: `Service limitations and liability caps:

- **"As Is" Basis**: The service is provided without warranty of specific fitness for purpose.
- **AI Behavior**: AI outputs are probabilistic; human oversight is recommended for critical workflows.
- **Liability Cap**: Our total liability is limited to the amount paid in the 12 months preceding a claim.`
  },
  {
    id: 'termination',
    title: 'Termination Protocol',
    icon: CheckCircle2,
    content: `Procedures for ending the agreement:

- **Voluntary**: You may cancel via the dashboard or written notice.
- **For Cause**: We may suspend accounts for TOS violations (e.g., API abuse, non-payment).
- **Effect**: Upon termination, API access is revoked. Data export remains available for 30 days.`
  },
  {
    id: 'changes-contact',
    title: 'Governance',
    icon: Mail,
    content: `Communication and updates:

- **Amendments**: Material changes to terms will be notified 30 days in advance.
- **Notices**: Official communications are sent to the primary email on file.
- **Contact**: Legal inquiries should be directed to support@supportpilot.cc.`
  }
];

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState('overview');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Scroll Spy Logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = termsSections.map(section => ({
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
        <title>Terms of Service - {COMPANY_NAME} | Legal Agreement</title>
        <meta name="description" content="Terms of service and user agreement for the {COMPANY_NAME} platform." />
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
                <div className="text-xs font-mono text-indigo-400 mb-1">DOCUMENT_ID: TOS-2025</div>
                <h1 className="text-2xl font-bold text-white">Terms of Service</h1>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto p-6 space-y-1 custom-scrollbar">
              {termsSections.map((section) => {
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
                <span>{Math.round(((termsSections.findIndex(s => s.id === activeSection) + 1) / termsSections.length) * 100)}%</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-300 ease-out"
                  style={{ width: `${((termsSections.findIndex(s => s.id === activeSection) + 1) / termsSections.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* --- RIGHT CONTENT --- */}
          <div className="flex-1 lg:pl-80 xl:pl-96">
            
            {/* Mobile Header */}
            <div className="lg:hidden p-6 border-b border-slate-800 bg-slate-950 flex items-center justify-between sticky top-0 z-50">
               <AceKyaLogo variant='dark'/>
               <div className="text-xs font-mono text-slate-500">TERMS_OF_SERVICE</div>
            </div>

            <div className="max-w-4xl mx-auto p-6 lg:p-16">
              
              {/* Intro Card */}
              <div className="mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6 font-mono">
                  <FileText size={12} />
                  <span>LEGAL AGREEMENT</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  Transparent & <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                    Fair Terms
                  </span>
                </h2>
                
                <p className="text-lg text-slate-400 leading-relaxed mb-8">
                  We believe in building partnerships, not locking you in. These terms outline our commitments to uptime, security, and your ownership rights.
                </p>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {[
                     { label: "Cancellation", value: "Anytime", icon: CheckCircle2 },
                     { label: "Uptime SLA", value: "99.9%", icon: Clock },
                     { label: "Money Back", value: "30 Days", icon: CreditCard },
                     { label: "Ownership", value: "100% Yours", icon: ShieldAlert },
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
                {termsSections.map((section) => (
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
                  title="Need Clarification?"
                  description="Our legal team is available to answer specific questions regarding enterprise agreements or compliance."
                  primaryButton={{
                    text: "Contact Legal Team",
                    href: "mailto:support@supportpilot.cc",
                    icon: <HelpCircle className="w-4 h-4" />,
                    variant: "email"
                  }}
                  secondaryButton={{
                    text: "Accept & Start Trial",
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