import { Save, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SaveConfigurationSectionProps {
  onSave: () => void;
  isSaving: boolean;
  saveMessage: { type: 'success' | 'error'; text: string } | null;
  t: (key: string) => string;
  isMobile?: boolean;
}

export default function SaveConfigurationSection({ 
  onSave, 
  isSaving, 
  saveMessage, 
  t, 
  isMobile = false 
}: SaveConfigurationSectionProps) {
  
  return (
    <section className={`
      relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-xl
      ${isMobile ? 'p-4' : 'p-6'}
    `}>
      {/* Decorative Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

      <div className={`flex ${isMobile ? 'flex-col gap-4' : 'flex-row items-center justify-between gap-6'} relative z-10`}>
        
        {/* Text Context */}
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Save size={18} className="text-indigo-500" />
            {t("saveConfiguration")}
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-lg">
            {t("saveConfigurationDescription")}
          </p>
        </div>

        {/* Action Area */}
        <div className={`flex flex-col ${isMobile ? 'w-full' : 'items-end'}`}>
           <Button
            onClick={onSave}
            disabled={isSaving}
            className={`
              bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-indigo-500/50
              ${isMobile ? 'w-full py-6' : 'px-8 py-6'}
            `}
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t("saving")}
              </>
            ) : (
              <>
                <CheckCircle2 className="mr-2 h-4 w-4" />
                {t("saveSettings")}
              </>
            )}
          </Button>

          {/* Feedback Message */}
          {saveMessage && (
            <div className={`mt-3 flex items-center gap-2 text-xs font-medium animate-in fade-in slide-in-from-top-2
              ${saveMessage.type === 'success' ? 'text-emerald-400' : 'text-red-400'}
            `}>
              {saveMessage.type === 'success' ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
              {saveMessage.text}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}