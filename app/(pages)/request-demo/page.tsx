"use client";
import { useState } from "react";
import { 
  Video, 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  AlertTriangle,
  ShieldCheck,
  Zap,
  Activity
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SuccessModal from "@/components/SuccessModal";
import NoCreditCardBadge from "@/components/NoCreditCardBadge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Validation Schema
const DemoRequestFormSchema = z.object({
  email: z.string().email('invalid_email'),
  name: z.string().min(2, 'name_too_short'),
  company: z.string().min(2, 'company_too_short'),
  businessType: z.string().optional(),
  expectedConversations: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional()
});

type DemoRequestForm = z.infer<typeof DemoRequestFormSchema>;

export default function RequestDemoPage() {
  const { t } = useTranslation('landing');
  const { t: tErrors } = useTranslation('errors');
  const { registerElement, getAnimationClasses } = useScrollAnimation();
  
  const [formData, setFormData] = useState<DemoRequestForm>({
    email: "",
    name: "",
    company: "",
    businessType: "",
    expectedConversations: "",
    preferredTime: "",
    message: ""
  });
  const [errors, setErrors] = useState<Partial<DemoRequestForm>>({});
  const [serverError, setServerError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validateForm = (): boolean => {
    try {
      DemoRequestFormSchema.parse(formData);
      setErrors({});
      setServerError("");
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<DemoRequestForm> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof DemoRequestForm] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name as keyof DemoRequestForm]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    if (serverError) setServerError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setServerError("");
    
    try {
      const response = await fetch('/api/request-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        let errorCode = 'unknown_error';
        if (result.error) errorCode = result.error;
        setServerError(errorCode);
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setShowSuccessModal(true);
      setFormData({
        email: "",
        name: "",
        company: "",
        businessType: "",
        expectedConversations: "",
        preferredTime: "",
        message: ""
      });
    } catch (error) {
      console.error('Demo request error:', error);
      setIsSubmitting(false);
      setServerError('network_error');
    }
  };

  const getErrorMessage = (field: keyof DemoRequestForm) => errors[field] ? tErrors(`demo.errors.${errors[field]}`) : "";
  const getServerErrorMessage = () => serverError ? tErrors(`demo.errors.${serverError}`) : "";

  const benefits = [
    {
      icon: Video,
      title: "Live Walkthrough",
      description: "See the platform operate in real-time on your specific use case."
    },
    {
      icon: Users,
      title: "Solution Architecture",
      description: "Get personalized implementation advice from our engineering team."
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description: "Book a slot that fits your team's workflow."
    },
    {
      icon: Zap,
      title: "Rapid Deployment",
      description: "Learn how to go from zero to live agent in under 15 minutes."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 font-sans text-slate-400 selection:bg-indigo-500/30">
      
      {/* GLOBAL BACKGROUNDS */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none z-0" />

      <Header variant="dark" />
      
      <main className="flex-1 relative z-10 pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
               <Activity size={12} />
               <span>SYSTEM DEMONSTRATION</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Experience the Future <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                of Automated Support
              </span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Schedule a technical deep dive. See how our autonomous agents can resolve 80% of your tickets without human intervention.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* LEFT: Benefits Matrix */}
            <div className="space-y-10">
              <h2 className="text-2xl font-bold text-white mb-8 border-b border-slate-800 pb-4">
                What to Expect
              </h2>
              
              <div className="grid gap-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-4 group">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 group-hover:border-indigo-500/50 group-hover:text-indigo-300 transition-all">
                      <benefit.icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-indigo-200 transition-colors">
                        {benefit.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-xl bg-indigo-500/5 border border-indigo-500/20 flex gap-4">
                 <ShieldCheck className="text-indigo-400 shrink-0" size={24} />
                 <div>
                    <h4 className="text-white font-semibold mb-1">Zero Commitment</h4>
                    <p className="text-slate-400 text-sm">
                      This is a technical consultation, not a sales pitch. We'll assess if our architecture fits your stack.
                    </p>
                 </div>
              </div>
            </div>

            {/* RIGHT: Request Form */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm shadow-2xl relative overflow-hidden">
              
              {/* Form Header */}
              <div className="mb-8">
                 <h3 className="text-xl font-bold text-white mb-2">Initialize Request</h3>
                 <p className="text-slate-500 text-sm">Fill out the parameters below to book your session.</p>
              </div>

              {serverError && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-red-300 text-sm">{getServerErrorMessage()}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name & Email Group */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full bg-slate-950 border rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-700 ${errors.name ? 'border-red-500/50' : 'border-slate-800'}`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{getErrorMessage('name')}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Work Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full bg-slate-950 border rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-700 ${errors.email ? 'border-red-500/50' : 'border-slate-800'}`}
                      placeholder="john@company.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{getErrorMessage('email')}</p>}
                  </div>
                </div>

                {/* Company & Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Company Name *</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                      className={`w-full bg-slate-950 border rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-700 ${errors.company ? 'border-red-500/50' : 'border-slate-800'}`}
                      placeholder="Acme Inc."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Sector</label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    >
                      <option value="">Select Sector...</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="saas">SaaS</option>
                      <option value="agency">Agency</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Volume & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                   <div>
                    <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Monthly Tickets</label>
                    <select
                      name="expectedConversations"
                      value={formData.expectedConversations}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    >
                      <option value="">Select Volume...</option>
                      <option value="1-100">1 - 100</option>
                      <option value="100-1000">100 - 1,000</option>
                      <option value="1000-10000">1,000 - 10,000</option>
                      <option value="10000+">10,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Preferred Slot</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    >
                      <option value="">Select Time...</option>
                      <option value="morning">Morning (9am - 12pm)</option>
                      <option value="afternoon">Afternoon (12pm - 5pm)</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Context (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-700"
                    placeholder="Tell us about your current stack..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-indigo-500/50 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Request</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      <SuccessModal 
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        type="demo"
      />
    </div>
  );
}