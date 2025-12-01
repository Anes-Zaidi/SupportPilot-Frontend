"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  Bot, 
  BookOpen, 
  Code, 
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  FileText,
  Settings,
  Globe
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { getBorderStyles } from '@/app/lib/utils';

interface StepProps {
  step: number;
  title: string;
  description: string;
  details: {
    icon: React.ReactNode;
    label: string;
    description: string;
  }[];
  icon: React.ReactNode;
  color: string;
  delay: number;
}

const Step: React.FC<StepProps> = ({ 
  step, 
  title, 
  description, 
  details,
  icon, 
  color,
  delay 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Card className={`group relative h-full bg-white shadow-lg border-2 border-gray-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 ${getBorderStyles('default')}`}>
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            {/* Step Number & Icon */}
            <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center shadow-lg flex-shrink-0`}>
              <div className="text-white text-2xl">
                {icon}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge className={`bg-gradient-to-r ${color} text-white border-0`}>
                  Step {step}
                </Badge>
              </div>
              <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">
                {title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          </div>
          
          {/* Expandable Details */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200 group/button"
          >
            <span className="text-sm font-medium text-gray-700">
              {isExpanded ? 'Hide details' : 'Show what you can do'}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-600 group-hover/button:text-blue-600 transition-colors" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600 group-hover/button:text-blue-600 transition-colors" />
            )}
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 pt-4 border-t border-gray-200">
                  {details.map((detail, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-blue-50/50 hover:bg-blue-50 transition-colors"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <div className="text-white text-sm">
                          {detail.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 text-sm mb-1">
                          {detail.label}
                        </div>
                        <div className="text-gray-600 text-xs leading-relaxed">
                          {detail.description}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
        
        {/* Connecting Arrow for Desktop */}
        {step < 3 && (
          <div className="hidden lg:block absolute -right-8 top-1/2 transform -translate-y-1/2 z-20">
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-blue-100"
            >
              <ArrowRight className="w-6 h-6 text-blue-600" />
            </motion.div>
          </div>
        )}
      </Card>
    </motion.div>
  );
};


export default function HowItWorks() {
  const { t } = useTranslation('landing');
  const { registerElement, getAnimationClasses } = useScrollAnimation();

  const steps = [
    {
      step: 1,
      title: "Create Your Copilot",
      description: "Set up your AI assistant in minutes. Give it a name, choose language preferences, and customize its personality.",
      details: [
        {
          icon: <Bot className="w-4 h-4" />,
          label: "Name Your Copilot",
          description: "Choose a descriptive name that represents your brand (e.g., 'Customer Support Assistant')"
        },
        {
          icon: <Settings className="w-4 h-4" />,
          label: "Configure Settings",
          description: "Set language preferences (auto-detect recommended) and enable emojis for friendly conversations"
        },
        {
          icon: <FileText className="w-4 h-4" />,
          label: "Custom Prompt (Optional)",
          description: "Define your copilot's personality, tone, and behavior with a custom prompt (max 2000 characters)"
        }
      ],
      icon: <Bot />,
      color: "from-blue-600 to-blue-500",
      delay: 0.1
    },
    {
      step: 2,
      title: "Build Knowledge Base", 
      description: "Train your copilot with FAQs, business documents, and company information. The more you add, the smarter it gets.",
      details: [
        {
          icon: <FileText className="w-4 h-4" />,
          label: "Add FAQs",
          description: "Create question-answer pairs covering common customer inquiries. Start with 10-20 essential FAQs."
        },
        {
          icon: <BookOpen className="w-4 h-4" />,
          label: "Upload Files",
          description: "Upload PDFs, documents, and product catalogs. Files are automatically processed and made searchable."
        },
        {
          icon: <Settings className="w-4 h-4" />,
          label: "Business Details",
          description: "Add contact info, policies, hours, and company information to provide context to your copilot."
        }
      ],
      icon: <BookOpen />,
      color: "from-blue-500 to-cyan-500",
      delay: 0.2
    },
    {
      step: 3,
      title: "Integrate & Deploy",
      description: "Integrate your copilot into all of your platforms & social media with just a few clicks. Test in the playground, then go live!",
      details: [
        {
          icon: <Code className="w-4 h-4" />,
          label: "Get API Token",
          description: "Copy your API token from Settings. Keep it secure - it's like a password for your copilot."
        },
        {
          icon: <Globe className="w-4 h-4" />,
          label: "Integrate your copilot into your workspace",
          description: "Integrate your copilot into your CRM, website, social media, and mobile applications with just a few clicks."
        },
        {
          icon: <CheckCircle2 className="w-4 h-4" />,
          label: "Test & Launch",
          description: "Test your copilot in the Playground, then deploy. Monitor analytics to continuously improve."
        }
      ],
      icon: <Code />,
      color: "from-cyan-500 to-blue-600", 
      delay: 0.3
    }
  ];

  return (
    <section className="w-full bg-gradient-to-br from-gray-50 to-white py-20" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          {...registerElement('header')}
          className={getAnimationClasses('header', 'text-center mb-12')}
        >
          <Badge className="mb-4 px-4 py-2 text-sm bg-blue-100 text-blue-700 font-medium">
            ⚡ {t('howItWorks.badge', 'HOW IT WORKS')}
          </Badge>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('howItWorks.title', 'Get started in')}
            <span className="text-blue-600"> {t('howItWorks.titleHighlight', '3 simple steps')}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Build your AI customer support copilot in minutes. No coding required.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {steps.map((stepData) => (
            <Step key={stepData.step} {...stepData} />
          ))}
        </div>

      </div>
    </section>
  );
}
