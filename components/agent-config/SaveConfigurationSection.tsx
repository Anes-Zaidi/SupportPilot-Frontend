import { FaCheckSquare } from "react-icons/fa";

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
  if (isMobile) {
    return (
      <section className="bg-slate-700 rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
        <div className="space-y-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white">{t("saveConfiguration")}</h2>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">{t("saveConfigurationDescription")}</p>
          </div>
          <button
            onClick={onSave}
            disabled={isSaving}
            className={`w-full px-4 sm:px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
              isSaving
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg transform hover:scale-[1.02]'
            }`}
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm sm:text-base">{t("saving")}</span>
              </>
            ) : (
              <>
                <FaCheckSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">{t("saveSettings")}</span>
              </>
            )}
          </button>
          
          {/* Save Message */}
          {saveMessage && (
            <div className={`p-3 rounded-lg text-sm ${
              saveMessage.type === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {saveMessage.text}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-slate-700 rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white">{t("saveConfiguration")}</h2>
          <p className="text-xs sm:text-sm text-gray-300 mt-1">{t("saveConfigurationDescription")}</p>
        </div>
        <button
          onClick={onSave}
          disabled={isSaving}
          className={`px-4 sm:px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
            isSaving
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg transform hover:scale-[1.02]'
          }`}
        >
          {isSaving ? (
            <>
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm sm:text-base">{t("saving")}</span>
            </>
          ) : (
            <>
              <FaCheckSquare className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">{t("saveSettings")}</span>
            </>
          )}
        </button>
      </div>
      
      {/* Save Message */}
      {saveMessage && (
        <div className={`mt-4 p-3 rounded-lg text-sm ${
          saveMessage.type === 'success' 
            ? 'bg-green-50 text-green-800 border border-green-200' 
            : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {saveMessage.text}
        </div>
      )}
    </section>
  );
} 