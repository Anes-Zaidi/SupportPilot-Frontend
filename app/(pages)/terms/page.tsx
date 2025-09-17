"use client";
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaHandshake, FaRocket, FaUsers, FaCreditCard, FaShieldAlt, FaGavel, FaExclamationTriangle, FaEnvelope, FaChevronDown, FaChevronUp, FaClock, FaCheckCircle } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PageNavigation from '@/components/PageNavigation';
import { COMPANY_NAME } from '@/app/core/constants';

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
- 24/7 service availability
- Customer support from our team

## Service Levels:
- 99.9% uptime guarantee (excludes scheduled maintenance)
- Average response time under 0.5 seconds
- 24/7 AI service availability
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
- AI service operates 24/7/365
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

      <div className="min-h-screen bg-gradient-to-br from-white via-cyan-50 to-blue-50">
        {/* Header */}
        <PageNavigation 
          title="Terms of Service"
          subtitle="Fair & Transparent Terms"
          backUrl="/"
          backText="Back to Home"
        />

        {/* Last Updated Info */}
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between text-sm text-gray-500">
              <nav className="flex items-center space-x-2">
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
                <span className="text-gray-400">/</span>
                <span className="text-gray-900 font-medium">Terms of Service</span>
              </nav>
              <div>
                Last updated: December 2024
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 lg:py-12">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            
            {/* Table of Contents - Desktop Sidebar */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Contents</h3>
                  <nav className="space-y-2">
                    {termsSections.map((section) => (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === section.id
                            ? 'bg-blue-100 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <section.icon className="w-4 h-4" />
                          <span>{section.title}</span>
                        </div>
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              
              {/* Page Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-6">
                  <FaHandshake className="w-4 h-4" />
                  TERMS OF SERVICE
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Fair & <span className="text-blue-600">Transparent</span> Terms
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  We believe in honest, straightforward terms. No hidden fees, no gotchas, 
                  no confusing legal language. Just fair terms that work for everyone.
                </p>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                <div className="bg-white rounded-xl p-4 text-center border border-gray-200 shadow-sm">
                  <FaCheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-900">Cancel</div>
                  <div className="text-xs text-gray-600">Anytime</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border border-gray-200 shadow-sm">
                  <FaClock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-900">99.9%</div>
                  <div className="text-xs text-gray-600">Uptime</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border border-gray-200 shadow-sm">
                  <FaCreditCard className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-900">30-Day</div>
                  <div className="text-xs text-gray-600">Guarantee</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border border-gray-200 shadow-sm">
                  <FaShieldAlt className="w-8 h-8 text-cyan-500 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-900">Your Data</div>
                  <div className="text-xs text-gray-600">Stays Yours</div>
                </div>
              </div>

              {/* Terms Sections */}
              <div className="space-y-6">
                {termsSections.map((section) => (
                  <div key={section.id} id={section.id} className="scroll-mt-24">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                      <button
                        onClick={() => toggleSection(section.id)}
                        className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors lg:cursor-default"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                            <section.icon className="w-6 h-6 text-blue-600" />
                          </div>
                          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">
                            {section.title}
                          </h2>
                        </div>
                        <div className="lg:hidden">
                          {expandedSections.has(section.id) ? (
                            <FaChevronUp className="w-5 h-5 text-gray-400" />
                          ) : (
                            <FaChevronDown className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                      </button>
                      
                      <div className={`px-6 pb-6 ${expandedSections.has(section.id) ? 'block' : 'hidden lg:block'}`}>
                        <div className="pl-16 lg:pl-0">
                          <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed">
                            <ReactMarkdown 
                              remarkPlugins={[remarkGfm]}
                              components={{
                                h2: ({children}) => <h2 className="text-lg font-bold text-gray-900 mt-6 mb-3">{children}</h2>,
                                h3: ({children}) => <h3 className="text-base font-semibold text-gray-900 mt-4 mb-2">{children}</h3>,
                                p: ({children}) => <p className="mb-3 leading-relaxed">{children}</p>,
                                ul: ({children}) => <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>,
                                ol: ({children}) => <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>,
                                li: ({children}) => <li className="ml-2">{children}</li>,
                                strong: ({children}) => <strong className="font-semibold text-gray-900">{children}</strong>,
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
                    href="mailto:legal@acekya.ai"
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
        </div>
      </div>
    </>
  );
}
