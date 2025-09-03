"use client";
import { FaBolt, FaRocket, FaChartLine, FaClock, FaUsers, FaShieldAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const features = [
  {
    icon: <FaBolt className="text-blue-600 w-8 h-8" />,
    key: "orderManagement"
  },
  {
    icon: <FaRocket className="text-blue-600 w-8 h-8" />,
    key: "aiReplies"
  },
  {
    icon: <FaChartLine className="text-blue-600 w-8 h-8" />,
    key: "dashboard"
  },
  {
    icon: <FaClock className="text-blue-600 w-8 h-8" />,
    key: "speed"
  },
  {
    icon: <FaUsers className="text-blue-600 w-8 h-8" />,
    key: "multiChannel"
  },
  {
    icon: <FaShieldAlt className="text-blue-600 w-8 h-8" />,
    key: "security"
  },
];

export default function Features() {
  const { t } = useTranslation('landing');
  
  return (
    <section className="w-full py-20 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-6">
            {t('features.badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('features.title')}
            <span className="text-blue-600"> {t('features.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
                  {feature.icon}
                </div>
              </div>
              
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-3">
                  {t(`features.items.${feature.key}.highlight`)}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{t(`features.items.${feature.key}.title`)}</h3>
                <p className="text-gray-600 leading-relaxed mb-3">{t(`features.items.${feature.key}.desc`)}</p>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                  ✅ {t(`features.items.${feature.key}.benefit`)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 