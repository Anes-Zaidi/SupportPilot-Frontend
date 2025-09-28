"use client";
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaRocket, FaLightbulb, FaUsers, FaHandshake, FaChartLine, FaAward, FaGlobe, FaHeart } from "react-icons/fa";
import { FaXTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { 
  COMPANY_NAME, 
  BUSINESSES_WAITING, 
  TRUSTED_BY_BUSINESSES, 
  RESPONSE_TIME_DISPLAY, 
  ALWAYS_AVAILABLE, 
  SERVICE_IMPROVEMENT,
  CLIENT_CONFIG 
} from "../../core/constants";
import PageNavigation from '@/components/PageNavigation';

const teamMembers = [
  {
    name: "Anes Nasrallah ZAIDI",
    role: "Founder & Developer",
    bio: `The visionary behind ${COMPANY_NAME}, handling everything from AI development to business strategy. Passionate about making advanced AI accessible to small businesses worldwide.`,
    avatar: "AN",
    social: {
      linkedin: "#",
      twitter: "#"
    }
  }
];

const companyValues = [
  {
    icon: FaHeart,
    title: "Customer Obsession",
    description: "Every decision we make starts with asking: 'How does this help our customers grow their business?'"
  },
  {
    icon: FaLightbulb,
    title: "Innovation",
    description: "We're constantly pushing the boundaries of what AI can do for small businesses."
  },
  {
    icon: FaHandshake,
    title: "Trust & Security",
    description: "Your data and your customers' data are sacred. We protect them with bank-level security."
  },
  {
    icon: FaUsers,
    title: "Accessibility",
    description: "Advanced AI shouldn't be just for big corporations. We make it accessible to every business."
  }
];

const milestones = [
  {
    year: "07/2025",
    title: "The Spark",
    description: `Founded ${COMPANY_NAME} after seeing small businesses lose customers due to slow response times.`
  },
  {
    year: "08/2025",
    title: "First Customers",
    description: "Launched with our first customers, helping small businesses provide instant AI-powered customer service."
  },
  {
    year: "09/2025",
    title: "Growing Strong",
    description: "Expanding our customer base and continuously improving our AI models for better customer experiences."
  },
  {
    year: "2025",
    title: "Future Vision",
    description: "Building towards our goal of democratizing AI customer service for businesses worldwide."
  }
];

const stats = [
  { number: `${BUSINESSES_WAITING}+`, label: "Businesses Served" },
  { number: `${TRUSTED_BY_BUSINESSES}+`, label: "Customer Conversations" },
  { number: SERVICE_IMPROVEMENT, label: "Customer Satisfaction" },
  { number: RESPONSE_TIME_DISPLAY, label: "Average Response Time" }
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us - {COMPANY_NAME} | Our Story & Mission</title>
        <meta name="description" content={`Learn about ${COMPANY_NAME}'s mission to democratize AI customer service for small businesses. Meet our founder and discover our story of building the future of AI customer service.`} />
        <meta name="keywords" content={`about ${COMPANY_NAME}, company story, AI customer service team, small business AI, company mission`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={`About ${COMPANY_NAME} - Our Story & Mission`} />
        <meta property="og:description" content={`Meet the founder behind ${COMPANY_NAME} and learn how we're building the future of AI customer service for small businesses.`} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`${CLIENT_CONFIG.WEBSITE_URL}/about`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <PageNavigation 
          title="About"
          subtitle="Our Story & Mission"
          backUrl="/"
          backText="Back to Home"
        />

        {/* Breadcrumb Navigation */}
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <nav className="flex items-center space-x-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">About</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-white via-cyan-50 to-blue-100 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                               radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)`
            }}></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-8">
              <FaRocket className="w-4 h-4" />
              ABOUT {COMPANY_NAME.toUpperCase()}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              We&apos;re on a <span className="text-blue-600">mission</span> to democratize AI
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Every small business deserves enterprise-level customer service. We&apos;re making advanced AI 
              accessible to businesses of all sizes, helping them compete with the big players.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <div className="prose prose-lg text-gray-600">
                  <p className="mb-6">
                    It started with a simple observation: small businesses were losing customers because 
                    they couldn&apos;t respond fast enough to inquiries. While big corporations had teams of 
                    support agents and expensive software, small business owners were stuck answering 
                    messages manually at 2 AM.
                  </p>
                  <p className="mb-6">
                    We saw talented entrepreneurs losing sales simply because they 
                    couldn&apos;t be online {ALWAYS_AVAILABLE}. But more importantly, we experienced
                    terrible customer service experiences ourself, waiting hours for responses, getting generic 
                    automated replies, and feeling like just another number in a queue.
                  </p>
                  <p className="mb-6">
                    That&apos;s when we decided to build {COMPANY_NAME} - to give every small business the power 
                    of enterprise-level AI customer service, without the enterprise price tag. We wanted 
                    to create the kind of customer service experience we wished we had received.
                  </p>
                  <p>
                    Today, we&apos;re building towards our goal of serving businesses worldwide, helping them provide instant, 
                    intelligent customer service that&apos;s {ALWAYS_AVAILABLE}.
                  </p>
                </div>
              </div>
              
              <div className="mt-12 lg:mt-0">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                      <FaHeart className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Our Mission
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      To democratize AI-powered customer service, making it accessible and affordable 
                      for businesses of all sizes, so every entrepreneur can provide world-class 
                      customer experiences.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Values */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Values
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These principles guide every decision we make and every feature we build.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {companyValues.map((value, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                    <value.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600">
                From idea to building the future of AI customer service.
              </p>
            </div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      <p className='text-sm text-center'>{milestone.year}</p> 
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We&apos;re a passionate founder dedicated to making advanced AI accessible 
                to small businesses, helping them thrive in the digital age.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {member.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {member.name}
                      </h3>
                      <p className="text-blue-600 font-semibold mb-3">
                        {member.role}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {member.bio}
                      </p>
                      <div className="flex gap-3">
                        {member.social.linkedin && (
                          <a href={member.social.linkedin} className="text-gray-400 hover:text-blue-600 transition-colors">
                            <FaLinkedinIn className="w-5 h-5" />
                          </a>
                        )}
                        {member.social.twitter && (
                          <a href={member.social.twitter} className="text-gray-400 hover:text-blue-400 transition-colors">
                            <FaXTwitter className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Our Mission?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Whether you&apos;re a business looking to grow or a talented individual wanting to make 
              an impact, we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <FaRocket className="w-5 h-5" />
                Start Your Free Trial
              </Link>
              <a 
                href={`mailto:${CLIENT_CONFIG.SUPPORT_EMAIL}`}
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                <FaUsers className="w-5 h-5" />
                Join Our Team
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
