"use client";
import Link from "next/link";
import { FaBolt, FaArrowRight, FaPaperPlane } from "react-icons/fa";
import { MultiAppDemo } from "./multi-app-demo";
import { useTranslation } from "react-i18next";
import {smoothScrollTo} from "../app/lib/utils/SmoothScrool";
import { GridBackground } from "./GridBackground";
import { useImmediateAnimation } from "@/hooks/useImmediateAnimation";
import NoCreditCardBadge from "./NoCreditCardBadge";
import { 
  RESPONSE_TIME_DISPLAY, 
  ALWAYS_AVAILABLE, 
  SERVICE_IMPROVEMENT 
} from "../app/core/constants";


export default function Hero() {
  const { t } = useTranslation('landing');
  const { getAnimationClasses } = useImmediateAnimation();

  return (
    <section className="relative w-full min-h-screen flex items-top justify-center overflow-hidden">
      {/* Modern Blue/Cyan Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-cyan-50 to-blue-100"></div>
      
      <div className="relative w-full mx-auto px-4 py-5">
        {/* Grid Layout: Text on Left, Phone on Right */}
        <div className="grid grid-cols-1 gap-6 items-center">
          
          {/* Left Column - Text Content */}
          <GridBackground 
            className="text-center md:text-left mt-10"
            gridSize={60}
            opacity={0.2}
            gradientDirection="horizontal"
            gradientIntensity="medium"
          >
            {/* Main Headline */}
            <h1 className={`text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center ${getAnimationClasses()}`}>
              <span className="block">{t('hero.title', 'Never miss a customer again.')}</span>
              <div className="">
                {t('hero.subtitle', 'Your AI copilot handles support 24/7')}
              </div>
            </h1>

            {/* Sub-headline */}
            <p className={`text-md  md:text-xl text-gray-600 mb-12 w-full leading-relaxed text-center ${getAnimationClasses(300)}`}>
              {t('hero.description', 'Create your Copilot to automate customer service, so you can focus on growth — not inboxes.')}
              <br />
            </p>

            {/* Call-to-Action Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 mb-8 items-center justify-center ${getAnimationClasses(500)}`}>
              {/* <Link href="/signup">
                <button 
                  className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                   {t('hero.startForFree', 'Start for Free')}
                </button>
              </Link> */}
              <button 
                onClick={() => smoothScrollTo('beta-access')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                 {t('betaAccess.title', 'Get Beta Access')}
              </button>
              <Link href="/request-demo">
                <button 
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white border-2 border-gray-200 text-gray-900 rounded-xl font-semibold text-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 animate-fade-in"
                >
                   {t('hero.requestDemo', 'Request Demo')}
                </button>
              </Link>
            </div>

            {/* No Credit Card Badge */}
            <div className={`flex justify-center ${getAnimationClasses(700)}`}>
              <NoCreditCardBadge />
            </div>
          </GridBackground>

          {/* Right Column - Phone Animation */}
          <div className="flex justify-center lg:justify-center">
            <div className="">
              <MultiAppDemo autoStart={true} />
            </div>
          </div>

        </div>
          <div className="flex flex-col items-center justify-center w-full mt-10 gap-5">
            {/* Speed indicators */}
            <div className="grid grid-cols-3 gap-8 w-full">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{RESPONSE_TIME_DISPLAY}</div>
                <div className="text-gray-600">{t('hero.stats.responseTime', 'Average Response Time')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{ALWAYS_AVAILABLE}</div>
                <div className="text-gray-600">{t('hero.stats.alwaysAvailable', 'Always Available')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{SERVICE_IMPROVEMENT}</div>
                <div className="text-gray-600">{t('hero.stats.fasterService', 'Faster Customer Service')}</div>
              </div>
            </div>

            {/* Social Proof
            <div className="flex flex-col items-center gap-4 mb-8">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span className="text-gray-900 text-center font-semibold">{t('hero.trustedBy', `Trusted by ${TRUSTED_BY_BUSINESSES}+ ecommerce stores`)}</span>
            </div> */}
          </div>

      </div>

      {/* Modern Floating Elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-5 w-20 h-20 bg-gradient-to-br from-blue-300/15 to-cyan-300/15 rounded-full blur-lg animate-bounce delay-500"></div>
      <div className="absolute top-1/3 right-20 w-16 h-16 bg-gradient-to-br from-cyan-300/15 to-blue-400/15 rounded-full blur-lg animate-pulse delay-2000"></div>

    </section>
  );
} 