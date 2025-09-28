"use client";
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaLock, FaUserShield, FaDatabase, FaCookie, FaGlobe, FaEnvelope, FaChevronDown, FaChevronUp, FaShieldAlt, FaCheckCircle, FaClock, FaCreditCard } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { COMPANY_NAME } from '@/app/core/constants';
import AceKyaLogo from '@/components/AceKyaLogo';

const privacySections = [
  {
    id: 'overview',
    title: 'Privacy Overview',
    icon: FaShieldAlt,
    content: `At ${COMPANY_NAME}, your privacy is our top priority. We believe in complete transparency about how we handle your data. This policy explains what information we collect, how we use it, and most importantly - what we DON'T do with your data.`
  },
  {
    id: 'data-collection',
    title: 'Information We Collect',
    icon: FaDatabase,
    content: `We only collect information that's essential for providing our AI customer service platform:

- **Account Information**: Your name, email address, and company details when you sign up
- **Usage Data**: How you use our platform to improve our service (anonymized)  
- **Customer Conversations**: Messages processed by our AI (encrypted and never read by humans)
- **Technical Data**: IP address, browser type, and device information for security purposes`
  },
  {
    id: 'data-usage',
    title: 'How We Use Your Information',
    icon: FaUserShield,
    content: `Your data is used exclusively to provide and improve our service:

- **Service Delivery**: Processing customer conversations through our AI
- **Account Management**: Managing your subscription and providing support
- **Platform Improvement**: Analyzing usage patterns to enhance our AI (anonymized data only)
- **Security**: Protecting your account and preventing fraud
- **Communication**: Sending important updates about your account or our service`
  },
  {
    id: 'data-protection',
    title: 'How We Protect Your Data',
    icon: FaLock,
    content: `We implement industry-leading security measures:

- **Encryption**: All data is encrypted in transit and at rest using AES-256 encryption
- **Access Controls**: Strict employee access controls with multi-factor authentication
- **Regular Audits**: Quarterly security audits and penetration testing
- **Secure Infrastructure**: SOC 2 Type II compliant hosting with AWS
- **Data Minimization**: We only collect and store data that's absolutely necessary`
  },
  {
    id: 'data-sharing',
    title: 'Data Sharing & Third Parties',
    icon: FaGlobe,
    content: `We have a simple policy on data sharing:

## WE DO NOT SELL YOUR DATA. PERIOD.

We only share data in these limited circumstances:
- **Service Providers**: Trusted partners who help us operate our platform (under strict agreements)
- **Legal Requirements**: When required by law or to protect our legal rights
- **Business Transfer**: In the unlikely event of a merger or acquisition (with your consent)

We never share your customer conversations or personal information for marketing purposes.`
  },
  {
    id: 'cookies',
    title: 'Cookies & Tracking',
    icon: FaCookie,
    content: `We use cookies responsibly:

- **Essential Cookies**: Required for the platform to function (login sessions, security)
- **Analytics Cookies**: Help us understand how you use our platform (anonymized)
- **Preference Cookies**: Remember your settings and preferences

You can control cookie settings in your browser. Disabling essential cookies may affect platform functionality.`
  },
  {
    id: 'your-rights',
    title: 'Your Privacy Rights',
    icon: FaUserShield,
    content: `You have complete control over your data:

- **Access**: Request a copy of all data we have about you
- **Correction**: Update or correct any inaccurate information
- **Deletion**: Request deletion of your data (subject to legal requirements)
- **Portability**: Export your data in a machine-readable format
- **Objection**: Object to certain types of data processing
- **Restriction**: Request we limit how we process your data

Contact us anytime to exercise these rights.`
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    icon: FaDatabase,
    content: `We keep your data only as long as necessary:

- **Account Data**: Retained while your account is active, deleted within 30 days of account closure
- **Conversation Data**: Processed in real-time, not stored permanently unless required for service delivery
- **Usage Analytics**: Anonymized data may be retained for product improvement
- **Legal Requirements**: Some data may be retained longer if required by law`
  },
  {
    id: 'international',
    title: 'International Data Transfers',
    icon: FaGlobe,
    content: `If you're outside the United States:

- **Secure Transfers**: All international data transfers use approved safeguards
- **Privacy Shield**: We comply with applicable international privacy frameworks
- **Local Laws**: We respect local privacy laws including GDPR, CCPA, and others
- **Data Localization**: Option to store data in your region (enterprise plans)`
  },
  {
    id: 'contact',
    title: 'Contact Us',
    icon: FaEnvelope,
    content: `Questions about privacy? We're here to help:

**Privacy Officer**: privacy@acekya.ai  
**General Support**: support@acekya.ai  

## Mailing Address:
${COMPANY_NAME} Privacy Team  
[Your Address]  
[City, State, ZIP]

**Response time**: We respond to all privacy inquiries within 48 hours.`
  }
];

export default function PrivacyPage() {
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
      const sections = privacySections.map(section => ({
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
        <title>Privacy Policy - {COMPANY_NAME} | Your Data, Your Control</title>
        <meta name="description" content="Learn how {COMPANY_NAME} protects your privacy. We don't sell your data, use bank-level encryption, and give you complete control over your information." />
        <meta name="keywords" content="privacy policy, data protection, GDPR compliance, customer data security, AI privacy" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Privacy Policy - {COMPANY_NAME}" />
        <meta property="og:description" content="Transparent privacy practices. We protect your data with bank-level security and never sell your information." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://acekya.ai/privacy" />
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
            <h2 className="text-white text-2xl font-bold mb-6">Privacy Policy</h2>
            <nav className="space-y-2">
              {privacySections.map((section) => (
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
                <span>{Math.round(((privacySections.findIndex(s => s.id === activeSection) + 1) / privacySections.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${((privacySections.findIndex(s => s.id === activeSection) + 1) / privacySections.length) * 100}%`
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Privacy Content */}
        <div className="w-full lg:w-2/3 lg:ml-[33.333333%] bg-slate-900 flex flex-col gap-5 p-8 lg:p-12 overflow-y-auto">
          {/* Header */}
          <div className="mb-8">
            <nav className="flex items-center space-x-2 text-sm text-slate-400 mb-6">
              <Link href="/" className="hover:text-blue-400 transition-colors">
                Home
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-white font-medium">Privacy Policy</span>
            </nav>
            
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-full mb-6">
                <FaShieldAlt className="w-4 h-4" />
                PRIVACY POLICY
              </div>
              <h1 className="text-3xl font-bold text-white mb-4">
                Your Privacy, <span className="text-blue-400">Our Promise</span>
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
                We believe privacy should be simple and transparent. Here's exactly how we protect your data, 
                what we do with it, and what we'll never do.
              </p>
              <div className="text-slate-500 text-sm mt-4">
                Last updated: December 2024
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaLock className="w-6 h-6 text-green-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">Bank-Level</div>
              <div className="text-xs text-slate-400">Encryption</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaUserShield className="w-6 h-6 text-blue-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">GDPR</div>
              <div className="text-xs text-slate-400">Compliant</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaDatabase className="w-6 h-6 text-purple-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">No Data</div>
              <div className="text-xs text-slate-400">Selling</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
              <FaShieldAlt className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <div className="text-xs font-semibold text-white">SOC 2</div>
              <div className="text-xs text-slate-400">Certified</div>
            </div>
          </div>          

          {/* Privacy Sections */}
          <div className="space-y-6">
            {privacySections.map((section, index) => (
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
                          Section {index + 1} of {privacySections.length}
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
              Questions About Your Privacy?
            </h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Our privacy team is here to help. We respond to all privacy inquiries within 48 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:privacy@acekya.ai"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors"
              >
                <FaEnvelope className="w-4 h-4" />
                Email Privacy Team
              </a>
              <Link 
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-colors"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
