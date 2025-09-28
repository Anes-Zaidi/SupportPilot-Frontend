"use client";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getBorderStyles } from "@/app/lib/utils";
import { RESPONSE_TIME_DISPLAY } from "@/app/core/constants";

export default function Features() {
  const { t } = useTranslation('landing');
  const { registerElement, getAnimationClasses } = useScrollAnimation();
  
  const sections = [
    {
      key: 'customerSupport',
      gradient: 'from-blue-600 to-blue-500',
      bgGradient: 'from-blue-50 to-blue-100'
    },
    {
      key: 'dataSecurity', 
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      key: 'devFriendly',
      gradient: 'from-cyan-500 to-blue-600', 
      bgGradient: 'from-cyan-50 to-blue-50'
    }
  ];

  return (
    <section className="w-full py-20 bg-gradient-to-br from-gray-50 to-white" id="features">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 px-4 py-2 text-sm bg-blue-100 text-blue-700 font-medium">
            {t('features.badge')}
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('features.title')}
            <span className="text-blue-600"> {t('features.titleHighlight')}</span>
          </h2>
        </div>

        {/* Features Sections */}
        <div className="space-y-16">
          {sections.map((section) => {
            const items = Object.keys(t(`features.sections.${section.key}.items`, { returnObjects: true }));
            
            // Calculate optimal grid layout
            const getGridLayout = (itemCount: number) => {
              if (itemCount <= 2) return 'lg:grid-cols-2';
              if (itemCount === 3) return 'lg:grid-cols-3';
              if (itemCount === 4) return 'lg:grid-cols-2';
              if (itemCount === 5) return 'lg:grid-cols-3';
              if (itemCount === 6) return 'lg:grid-cols-3';
              return 'lg:grid-cols-4';
            };
            
            return (
            <div 
              key={section.key} 
              className="relative"
              {...registerElement(section.key)}
            >
              {/* Section Title */}
              <div className={getAnimationClasses(`${section.key}-title`, 'text-center mb-12')} {...registerElement(`${section.key}-title`)}>
                <h3 className={`text-3xl font-bold bg-gradient-to-r ${section.gradient} bg-clip-text text-transparent mb-4`}>
                  {t(`features.sections.${section.key}.title`)}
                </h3>
                <div className={`w-24 h-1 bg-gradient-to-r ${section.gradient} rounded-full mx-auto`}></div>
              </div>

              {/* Features Grid */}
              <div className={getAnimationClasses(`${section.key}-grid`, `grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-3xl bg-gradient-to-br ${section.bgGradient} border border-white/50 ${getGridLayout(items.length)}`, { delay: 300 })} {...registerElement(`${section.key}-grid`)}>
                {items.map((itemKey) => (
                  <Card 
                    key={itemKey}
                    className={`group bg-white/80 backdrop-blur-sm shadow-lg ${getBorderStyles('default')} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${section.gradient} flex items-center justify-center text-white text-xl`}>
                          {t(`features.sections.${section.key}.items.${itemKey}.title`).split(' ')[0]}
                        </div>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`w-fit text-xs font-medium border-${section.gradient.split(' ')[0].split('-')[1]}-200 text-${section.gradient.split(' ')[0].split('-')[1]}-700`}
                      >
                        {t(`features.sections.${section.key}.items.${itemKey}.highlight`, { RESPONSE_TIME_DISPLAY })}
                      </Badge>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardTitle className="text-lg font-bold text-gray-900 mb-3 leading-tight">
                        {t(`features.sections.${section.key}.items.${itemKey}.title`)}
                      </CardTitle>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {t(`features.sections.${section.key}.items.${itemKey}.desc`, { RESPONSE_TIME_DISPLAY })}
                      </p>
                      <Badge 
                        variant="secondary" 
                        className="bg-green-100 text-green-700 hover:bg-green-200 text-xs font-medium"
                      >
                        ✅ {t(`features.sections.${section.key}.items.${itemKey}.benefit`)}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
} 