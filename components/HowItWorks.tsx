"use client";

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  Building2, 
  Plug, 
  BarChart3, 
  ArrowRight, 
  CheckCircle,
  Zap,
  Clock,
  Users
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { getBorderStyles } from '@/app/lib/utils';

interface StepProps {
  step: number;
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  color: string;
  delay: number;
}

const Step: React.FC<StepProps> = ({ 
  step, 
  title, 
  description, 
  features, 
  icon, 
  color,
  delay 
}) => {
  return (
    <div className="h-full">
      <Card className={`group relative h-full bg-white/80 backdrop-blur-sm shadow-lg border-2 border-gray-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 ${getBorderStyles('default')}`}>
        
        <CardContent className="px-4 py-1">
          <div className="flex items-center justify-between">
            {/* Icon */}
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center mb-4 shadow-md`}>
              <div className="text-white text-xl">
                {icon}
              </div>
            </div>
            {/* Step Number */}
            <div className="">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center shadow-lg`}>
                <span className="text-white font-bold text-lg">{step}</span>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">
              {title}
            </h3>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {description}
            </p>
            
            {/* Features List */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        
        {/* Connecting Arrow for Desktop */}
        {step < 3 && (
          <div className="hidden lg:block absolute -right-8 top-1/2 transform -translate-y-1/2 z-20">
            <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-blue-100">
              <ArrowRight className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};


export default function HowItWorks() {
  const { t } = useTranslation('landing');
  const { registerElement, getAnimationClasses } = useScrollAnimation();
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  const steps = [
    {
      step: 1,
      title: t('howItWorks.steps.1.title'),
      description: t('howItWorks.steps.1.description'),
      features: [
        t('howItWorks.steps.1.features.0'),
        t('howItWorks.steps.1.features.1'),
        t('howItWorks.steps.1.features.2'),
        t('howItWorks.steps.1.features.3')
      ],
      icon: <Building2 />,
      color: "from-blue-600 to-blue-500",
      delay: 0.2
    },
    {
      step: 2,
      title: t('howItWorks.steps.2.title'), 
      description: t('howItWorks.steps.2.description'),
      features: [
        t('howItWorks.steps.2.features.0'),
        t('howItWorks.steps.2.features.1'),
        t('howItWorks.steps.2.features.2'),
        t('howItWorks.steps.2.features.3')
      ],
      icon: <Plug />,
      color: "from-blue-500 to-cyan-500",
      delay: 0.4
    },
    {
      step: 3,
      title: t('howItWorks.steps.3.title'),
      description: t('howItWorks.steps.3.description'),
      features: [
        t('howItWorks.steps.3.features.0'),
        t('howItWorks.steps.3.features.1'),
        t('howItWorks.steps.3.features.2'),
        t('howItWorks.steps.3.features.3'),
      ],
      icon: <BarChart3 />,
      color: "from-cyan-500 to-blue-600", 
      delay: 0.6
    }
  ];

  // Auto-play carousel on mobile
  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 15000);

    return () => clearInterval(interval);
  }, [api]);

  // Update current slide
  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="w-full  bg-gradient-to-br from-gray-50 to-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 p-5">
        {/* Section Header */}
        <div 
          {...registerElement('header')}
          className={getAnimationClasses('header', 'text-center mb-16')}
        >
          <Badge className="mb-6 px-4 py-2 text-sm bg-blue-100 text-blue-700 font-medium">
            ⚡ {t('howItWorks.badge')}
          </Badge>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('howItWorks.title')}
            <span className="text-blue-600"> {t('howItWorks.titleHighlight')}</span>
          </h2>
        
        </div>

        {/* Desktop Grid */}
        <div className={`hidden lg:grid lg:grid-cols-3 gap-6 p-4 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 border border-white/50 ${getBorderStyles('default')}`}>
          {steps.map((stepData) => (
            <motion.div
              key={stepData.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: stepData.delay }}
              viewport={{ once: true }}
            >
              <Step {...stepData} />
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden">
          <div className={`p-4 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 border border-white/50 ${getBorderStyles('default')}`}>
            <Carousel
              setApi={setApi}
              className="w-full max-w-sm mx-auto"
              opts={{
                align: "start",
                loop: true,
              }}
            >
              <CarouselContent>
                {steps.map((stepData) => (
                  <CarouselItem key={stepData.step}>
                    <div className="p-1">
                      <Step {...stepData} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden" />
              <CarouselNext className="hidden" />
            </Carousel>
            
            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {steps.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === current 
                      ? 'bg-blue-600 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  onClick={() => api?.scrollTo(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
