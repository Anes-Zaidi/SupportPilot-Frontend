'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Store, 
  Globe, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Mail, 
  Brain
} from 'lucide-react';

const PlatformIntegrationAnimation: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('platform-animation');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const platforms = [
    { name: 'Shopify', icon: <Store className="w-5 h-5" />, color: 'from-green-500 to-green-600' },
    { name: 'WooCommerce', icon: <ShoppingCart className="w-5 h-5" />, color: 'from-blue-500 to-blue-600' },
    { name: 'YouCan', icon: <Globe className="w-5 h-5" />, color: 'from-purple-500 to-purple-600' }
  ];

  const channels = [
    { name: 'Instagram', icon: <Instagram className="w-5 h-5" />, color: 'from-pink-500 to-purple-500' },
    { name: 'Facebook', icon: <Facebook className="w-5 h-5" />, color: 'from-blue-600 to-blue-700' },
    { name: 'WhatsApp', icon: <MessageCircle className="w-5 h-5" />, color: 'from-green-600 to-green-700' },
    { name: 'Gmail', icon: <Mail className="w-5 h-5" />, color: 'from-red-500 to-red-600' }
  ];

  return (
    <div id="platform-animation" className="w-full py-12 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Seamless Platform Integration
          </h2>
          <p className="text-gray-600">
            Connect your e-commerce platforms to social media and communication channels
          </p>
        </motion.div>

        {/* Grid-based layout for perfect alignment */}
        <div className="grid grid-cols-3 gap-8 items-center relative">
          
          {/* Left Column - E-commerce Platforms */}
          <div className="flex flex-col items-center space-y-8">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-gradient-to-br ${platform.color} p-4 rounded-lg shadow-md text-white text-center min-w-[120px] relative`}
              >
                <div className="mb-2">{platform.icon}</div>
                <p className="text-sm font-medium">{platform.name}</p>
                
                {/* Connection line start */}
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-4 h-1 bg-gray-400 rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Column - AI Processing Hub */}
          <div className="flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-gradient-to-br from-yellow-500 to-orange-500 p-6 rounded-xl shadow-lg text-white text-center min-w-[140px] relative z-10"
            >
              <div className="mb-3">{<Brain className="w-8 h-8 mx-auto" />}</div>
              <p className="text-base font-medium">AI Processing</p>
              
              {/* Animated dots */}
              <div className="flex justify-center space-x-1 mt-3">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                    className="w-2 h-2 bg-white rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Social Media Channels */}
          <div className="flex flex-col items-center space-y-8">
            {channels.map((channel, index) => (
              <motion.div
                key={channel.name}
                initial={{ opacity: 0, x: 20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className={`bg-gradient-to-br ${channel.color} p-4 rounded-lg shadow-md text-white text-center min-w-[120px] relative`}
              >
                <div className="mb-2">{channel.icon}</div>
                <p className="text-sm font-medium">{channel.name}</p>
                
                {/* Connection line end */}
                <div className="absolute -left-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-4 h-1 bg-gray-400 rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connection Lines - Simple and reliable */}
        <div className="relative -mt-8">
          {/* Horizontal connection lines */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-2xl">
              {/* Line from left platforms to center */}
              <div className="flex justify-between items-center">
                <div className="w-1/3 h-0.5 bg-gray-400 rounded-full"></div>
                <div className="w-1/3 h-0.5 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Particles */}
        <div className="relative -mt-8">
          <div className="flex justify-center">
            <div className="w-full max-w-2xl relative">
              {/* Particles flowing from left to center */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={`left-particle-${i}`}
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.3, delay: 1.2 + i * 0.2 }}
                  className="absolute"
                  style={{ top: `${20 + i * 32}px` }}
                >
                  <motion.div
                    animate={{
                      x: [0, 200]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3
                    }}
                    className="w-2 h-2 bg-yellow-400 rounded-full shadow-lg"
                  />
                </motion.div>
              ))}

              {/* Particles flowing from center to right */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={`right-particle-${i}`}
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.3, delay: 1.6 + i * 0.2 }}
                  className="absolute"
                  style={{ top: `${20 + i * 32}px` }}
                >
                  <motion.div
                    animate={{
                      x: [200, 400]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3
                    }}
                    className="w-2 h-2 bg-blue-400 rounded-full shadow-lg"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformIntegrationAnimation;
