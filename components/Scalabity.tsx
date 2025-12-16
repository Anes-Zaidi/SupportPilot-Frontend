import { Server, Bot, Zap, Lightbulb, ShieldCheck, Activity } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface FeatureProps {
  icon: React.ElementType;
  title: string;
  description: string[];
  tag?: string;
  colorClass: string;
}

const FeatureCard = ({ icon: Icon, title, description, tag, colorClass }: FeatureProps) => {
  return (
    <div className="group relative h-full bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:bg-slate-900/60 hover:border-slate-700 transition-all duration-300">
      {/* Hover Gradient Effect */}
      <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500 bg-gradient-to-br", colorClass)} />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className={cn("p-3 rounded-xl bg-slate-950 border border-slate-800 shadow-lg group-hover:scale-110 transition-transform duration-300", colorClass.replace('from-', 'text-'))}>
            <Icon className="w-6 h-6" />
          </div>
          {tag && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
              {tag}
            </span>
          )}
        </div>

        {/* Content */}
        <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-indigo-100 transition-colors">
          {title}
        </h3>
        
        <ul className="space-y-3 mb-6 flex-grow">
          {description.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-slate-400 text-sm leading-relaxed">
              <span className={cn("mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0", colorClass.replace('from-', 'bg-'))} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default function EnterpriseFeatures() {
  const features = [
    {
      title: "Enterprise-grade Scalability",
      icon: Server,
      colorClass: "from-indigo-500 to-blue-600", // Indigo/Blue theme
      tag: "Infrastructure",
      description: [
        "Handles thousands of concurrent conversations reliably without latency.",
        "SLAs, uptime guarantees, and dedicated support included.",
        "Fully managed infrastructure that grows with you.",
      ],
    },
    {
      title: "Production-ready AI Agents",
      icon: Bot,
      colorClass: "from-emerald-500 to-teal-500", // Green/Teal theme
      tag: "AI Core",
      description: [
        "Designed specifically for complex chat use cases.",
        "Full conversation lifecycle management built-in.",
        "Secure access to your proprietary data for accurate responses.",
      ],
    },
    {
      title: "Optimized for Performance",
      icon: Zap,
      colorClass: "from-orange-500 to-amber-500", // Orange/Amber theme
      tag: "Speed",
      description: [
        "Infrastructure built for large user bases and 24/7 service.",
        "Drastically reduces human support load.",
        "Engineered to scale effortlessly with business growth.",
      ],
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-indigo-400 tracking-wide uppercase">
            Why Choose Our Platform
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Built for scale, engineered for trust.
          </p>
          <p className="mt-4 text-lg text-slate-400">
            We handle the heavy lifting of AI infrastructure so you can focus on your customers.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>

        {/* Bottom Callout / Conclusion */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-900 border border-slate-800 p-1 relative overflow-hidden group">
            <div className="absolute inset-0 bg-indigo-500/5 group-hover:bg-indigo-500/10 transition-colors" />
            <div className="relative flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-8 rounded-xl bg-slate-950/50 backdrop-blur-sm">
                <div className="flex-shrink-0 p-4 bg-yellow-500/10 rounded-full border border-yellow-500/20">
                    <Lightbulb className="w-8 h-8 text-yellow-400" />
                </div>
                <div className="text-center sm:text-left">
                    <h4 className="text-lg font-semibold text-white mb-2">
                        Ideally suited for high-volume needs
                    </h4>
                    <p className="text-slate-300 leading-relaxed">
                        If your primary objective is <span className="text-white font-medium">high-volume chatbot traffic</span>, 
                        with <span className="text-emerald-400">reliable uptime</span> and <span className="text-indigo-400">minimal engineering effort</span>, 
                        this infrastructure is built for you.
                    </p>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
}