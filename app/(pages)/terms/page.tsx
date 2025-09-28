"use client";
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaHandshake, FaRocket, FaUsers, FaCreditCard, FaShieldAlt, FaGavel, FaExclamationTriangle, FaEnvelope, FaChevronDown, FaChevronUp, FaClock, FaCheckCircle } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PageNavigation from '@/components/PageNavigation';
import { COMPANY_NAME, ALWAYS_AVAILABLE, RESPONSE_TIME_DISPLAY } from '@/app/core/constants';
import AceKyaLogo from '@/components/AceKyaLogo';

const termsSections = [
  {
    id: 'overview',
    title: 'Terms Overview',
    icon: FaHandshake,
    content: `Welcome to ${COMPANY_NAME}! These terms are designed to be fair and straightforward. By using our service, you agree to these terms. We've written them in plain English to make sure you understand exactly what you're agreeing to.

## Key points:
- You can cancel anytime with 30 days notice
- We provide the service as described, with 99.9% uptime guarantee
- You own your data, we just process it
- Fair use applies - no abuse or illegal activities
- We're here to help your business grow`
  },
  {
    id: 'service-description',
    title: 'Our Service',
    icon: FaRocket,
    content: `${COMPANY_NAME} provides AI-powered customer service automation for ecommerce businesses:

## What We Provide:
- AI chatbot for customer inquiries
- Multi-channel conversation management (WhatsApp, Facebook, Instagram, etc.)
- Order tracking and management integration
- Analytics and reporting dashboard
- {ALWAYS_AVAILABLE} service availability
- Customer support from our team

## Service Levels:
- 99.9% uptime guarantee (excludes scheduled maintenance)
- Average response time under {RESPONSE_TIME_DISPLAY}
- {ALWAYS_AVAILABLE} AI service availability
- Human support during business hours (9 AM - 6 PM EST)`
  },
  {
    id: 'user-responsibilities',
    title: 'Your Responsibilities',
    icon: FaUsers,
    content: `To use ${COMPANY_NAME} effectively and fairly:

## Account Security:
- Keep your login credentials secure
- Don't share your account with unauthorized users
- Notify us immediately of any security breaches
- Use strong passwords and enable two-factor authentication when available

## Acceptable Use:
- Use the service for legitimate business purposes only
- Don't send spam or unsolicited messages through our platform
- Comply with all applicable laws and regulations
- Respect other users and our support team
- Don't attempt to reverse engineer or hack our service

## Content Responsibility:
- You're responsible for all content sent through our platform
- Ensure your customer communications comply with local laws
- Don't use our service for illegal activities or harmful content`
  },
  {
    id: 'billing-payments',
    title: 'Billing & Payments',
    icon: FaCreditCard,
    content: `Our billing is straightforward and transparent:

## Payment Terms:
- Monthly or annual billing cycles available
- Payments are due at the start of each billing period
- We accept major credit cards and PayPal
- All prices are in USD unless otherwise specified
- Automatic renewal unless cancelled

## Free Trial:
- 14-day free trial for new customers
- No credit card required for trial signup
- Full access to all features during trial
- Cancel anytime during trial with no charges

## Refunds:
- 30-day money-back guarantee for new subscriptions
- Prorated refunds for annual plans if cancelled within 30 days
- No refunds for partial months after the guarantee period
- Refunds processed within 5-10 business days

## Price Changes:
- We'll give you 30 days notice before any price increases
- Current subscribers keep their pricing for 12 months after any increase
- You can cancel before price changes take effect`
  },
  {
    id: 'data-usage',
    title: 'Data & Privacy',
    icon: FaShieldAlt,
    content: `Your data belongs to you. Here's how we handle it:

## Your Data Rights:
- You own all your customer data and conversations
- We process data only to provide our service
- You can export your data anytime
- We delete your data within 30 days of account cancellation

## Our Data Use:
- We use conversation data to train our AI (anonymized only)
- Technical usage data helps us improve the platform
- We never sell your data to third parties
- All data is encrypted and securely stored

## Data Security:
- Bank-level encryption for all data
- Regular security audits and updates
- SOC 2 Type II compliance
- GDPR and CCPA compliant data handling

## Data Retention:
- Active conversation data stored for service delivery
- Backup data retained for 90 days after deletion
- Analytics data (anonymized) may be retained longer for service improvement`
  },
  {
    id: 'service-availability',
    title: 'Service Availability',
    icon: FaClock,
    content: `We're committed to keeping your AI assistant running smoothly:

## Uptime Guarantee:
- 99.9% uptime commitment (excludes scheduled maintenance)
- Scheduled maintenance announced 48 hours in advance
- Emergency maintenance may occur with minimal notice
- Service credits provided for extended outages

## Service Limitations:
- Fair use policy applies - no excessive API abuse
- Rate limits may apply to prevent system overload
- We may temporarily restrict access for security reasons
- Some features may have usage limits based on your plan

## Support Availability:
- AI service operates {ALWAYS_AVAILABLE}
- Human customer support: Monday-Friday, 9 AM - 6 PM EST
- Emergency support available for critical issues
- Response time: Within 24 hours for standard issues, 4 hours for urgent issues`
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    icon: FaGavel,
    content: `Respecting intellectual property rights:

## Our Rights:
- ${COMPANY_NAME} platform, software, and AI models are our property
- Our trademarks, logos, and branding materials are protected
- You can't copy, modify, or redistribute our software
- We retain all rights to improvements and updates

## Your Rights:
- You retain ownership of your business data and content
- Your branding and customer data remain yours
- You can use our service to support your business operations
- You keep all rights to your customer relationships

## Third-Party Content:
- You're responsible for ensuring you have rights to any content you upload
- Don't upload copyrighted material without permission
- Respect third-party trademarks and intellectual property
- We'll respond to valid DMCA takedown requests`
  },
  {
    id: 'limitations',
    title: 'Limitations & Disclaimers',
    icon: FaExclamationTriangle,
    content: `Important limitations to understand:

## Service Limitations:
- AI responses may not always be perfect - human oversight is recommended
- We don't guarantee specific business outcomes or revenue increases
- Service depends on third-party integrations (WhatsApp, Facebook, etc.)
- Internet connectivity required for service access

## Liability Limitations:
- Our liability is limited to the amount you pay us monthly
- We're not responsible for lost profits or indirect damages
- You're responsible for backing up important data
- Force majeure events (natural disasters, etc.) may affect service

## Disclaimers:
- Service provided "as is" with continuous improvements
- We don't guarantee compatibility with all third-party services
- AI technology is constantly evolving - features may change
- You should maintain alternative customer service methods as backup

## No Warranties:
- While we strive for excellence, we can't guarantee perfection
- Your use of the service is at your own risk
- We disclaim implied warranties to the extent permitted by law`
  },
  {
    id: 'termination',
    title: 'Account Termination',
    icon: FaCheckCircle,
    content: `Ending our relationship (we hope it never comes to this!):

## Your Right to Cancel:
- Cancel anytime with 30 days written notice
- No cancellation fees or penalties
- Access continues until the end of your billing period
- Data export available for 30 days after cancellation

## Our Right to Terminate:
- We may terminate for violation of these terms
- 30 days notice for non-payment (opportunity to cure)
- Immediate termination for illegal activities or abuse
- We'll try to work with you to resolve issues first

## What Happens When You Cancel:
- Your AI service stops at the end of the billing period
- Data remains available for 30 days for export
- No refunds for partial months (except during guarantee period)
- You can reactivate anytime by contacting us

## Data After Termination:
- 30-day grace period to export your data
- All data permanently deleted after 30 days
- Anonymized analytics data may be retained for service improvement
- We'll provide confirmation of data deletion upon request`
  },
  {
    id: 'changes-contact',
    title: 'Changes & Contact',
    icon: FaEnvelope,
    content: `Keeping you informed and staying in touch:

## Changes to Terms:
- We'll notify you 30 days before any significant changes
- Continued use after changes means you accept the new terms
- You can cancel if you don't agree with changes
- We'll clearly explain what's changing and why

## How We'll Contact You:
- Email notifications to your registered email address
- Important updates posted in your dashboard
- Emergency notifications may be sent via multiple channels
- You can update your communication preferences anytime

## How to Contact Us:
**General Support:** support@acekya.ai  
**Legal/Terms Questions:** legal@acekya.ai  
**Privacy Concerns:** privacy@acekya.ai  
**Billing Issues:** billing@acekya.ai

## Mailing Address:
${COMPANY_NAME} Legal Department  
[Your Business Address]  
[City, State, ZIP Code]

## Response Times:
- General inquiries: Within 24 hours
- Billing issues: Within 12 hours
- Legal matters: Within 48 hours
- Emergency issues: Within 4 hours

We're here to help and want to make sure you have a great experience with ${COMPANY_NAME}!`
  }
];

export default function TermsPage() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['overview']));
  const [activeSection, setActiveSection] = useState('overview');

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Scroll spy effect to update active section based on scroll position
  React.useEffect(() => {
    const handleScroll = () => {
      const sections = termsSections.map(section => ({
        id: section.id,
        element: document.getElementById(section.id),
      }));

      const scrollPosition = window.scrollY + 200; // Offset for better UX

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once to set initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Head>
        <title>Terms of Service - {COMPANY_NAME} | Fair & Transparent Terms</title>
        <meta name="description" content="Read {COMPANY_NAME}'s fair and transparent terms of service. Cancel anytime, 99.9% uptime guarantee, and user-friendly policies for our AI customer service platform." />
        <meta name="keywords" content="terms of service, SaaS terms, AI customer service terms, user agreement, service level agreement" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Terms of Service - {COMPANY_NAME}" />
        <meta property="og:description" content="Fair and transparent terms for our AI customer service platform. Cancel anytime with 30 days notice." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://acekya.ai/terms" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen flex">
        {/* Left Panel - Fixed Navigation */}
        <div className="hidden lg:flex lg:w-1/3 bg-slate-950 flex-col gap-8 p-8 fixed left-0 top-0 h-screen overflow-y-auto scrollbar-hide ">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <AceKyaLogo />
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h2 className="text-white text-2xl font-bold mb-6">Terms of Service</h2>
            <nav className="space-y-2">
              {termsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                    activeSection === section.id
                      ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:transform hover:scale-102'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <section.icon className="w-4 h-4" />
                    <span className="font-medium">{section.title}</span>
                  </div>
                </button>
              ))}
            </nav>
          </div>

          {/* Progress Indicator */}
          <div className="mt-auto">
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span>Progress</span>
                <span>{Math.round(((termsSections.findIndex(s => s.id === activeSection) + 1) / termsSections.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${((termsSections.findIndex(s => s.id === activeSection) + 1) / termsSections.length) * 100}%`
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Terms Content */}
        <div className="w-full lg:w-2/3 lg:ml-[33.333333%] bg-slate-900 flex flex-col gap-5 p-8 lg:p-12 overflow-y-auto">
          {/* Header */}
          <div className="mb-8">
            <nav className="flex items-center space-x-2 text-sm text-slate-400 mb-6">
              <Link href="/" className="hover:text-blue-400 transition-colors">
                Home
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-white font-medium">Terms of Service</span>
            </nav>
            
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-full mb-6">
                <FaHandshake className="w-4 h-4" />
                TERMS OF SERVICE
              </div>
              <h1 className="text-3xl font-bold text-white mb-4">
                Fair & <span className="text-blue-400">Transparent</span> Terms
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
                We believe in honest, straightforward terms. No hidden fees, no gotchas, 
                no confusing legal language. Just fair terms that work for everyone.
              </p>
              <div className="text-slate-500 text-sm mt-4">
                Last updated: September 2025
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaCheckCircle className="w-6 h-6 text-green-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">Cancel</div>
              <div className="text-xs text-slate-400">Anytime</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaClock className="w-6 h-6 text-blue-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">99.9%</div>
              <div className="text-xs text-slate-400">Uptime</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaCreditCard className="w-6 h-6 text-purple-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">30-Day</div>
              <div className="text-xs text-slate-400">Guarantee</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaShieldAlt className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">Your Data</div>
              <div className="text-xs text-slate-400">Stays Yours</div>
            </div>
          </div>          

          {/* Terms Sections */}
          <div className="space-y-6">
            {termsSections.map((section, index) => (
              <div key={section.id} id={section.id} className="scroll-mt-24">
                <div className={`bg-slate-800 rounded-2xl border overflow-hidden transition-all duration-300 ${
                  activeSection === section.id 
                    ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                    : 'border-slate-700'
                }`}>
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-slate-700 transition-colors lg:cursor-default"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        activeSection === section.id 
                          ? 'bg-blue-500 shadow-lg' 
                          : 'bg-blue-600'
                      }`}>
                        <section.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className={`text-xl lg:text-2xl font-bold transition-colors duration-300 ${
                          activeSection === section.id ? 'text-blue-400' : 'text-white'
                        }`}>
                          {section.title}
                        </h2>
                        <div className="text-xs text-slate-400 mt-1">
                          Section {index + 1} of {termsSections.length}
                        </div>
                      </div>
                    </div>
                    <div className="lg:hidden">
                      {expandedSections.has(section.id) ? (
                        <FaChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <FaChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </button>
                  
                  <div className={`px-6 pb-6 ${expandedSections.has(section.id) ? 'block' : 'hidden lg:block'}`}>
                    <div className="pl-16 lg:pl-0">
                      <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed">
                        <ReactMarkdown 
                          remarkPlugins={[remarkGfm]}
                          components={{
                            h2: ({children}) => <h2 className="text-lg font-bold text-white mt-6 mb-3">{children}</h2>,
                            h3: ({children}) => <h3 className="text-base font-semibold text-white mt-4 mb-2">{children}</h3>,
                            p: ({children}) => <p className="mb-3 leading-relaxed text-slate-300">{children}</p>,
                            ul: ({children}) => <ul className="list-disc list-inside mb-3 space-y-1 text-slate-300">{children}</ul>,
                            ol: ({children}) => <ol className="list-decimal list-inside mb-3 space-y-1 text-slate-300">{children}</ol>,
                            li: ({children}) => <li className="ml-2">{children}</li>,
                            strong: ({children}) => <strong className="font-semibold text-white">{children}</strong>,
                          }}
                        >
                          {section.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">
              Questions About Our Terms?
            </h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              We're here to help clarify anything. Our team responds to all inquiries within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:support@ecomcopilot.net"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors"
              >
                <FaEnvelope className="w-4 h-4" />
                Ask Legal Team
              </a>
              <Link 
                href="/signup"
                className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-colors"
              >
                <FaRocket className="w-4 h-4" />
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
