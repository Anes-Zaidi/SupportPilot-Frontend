import { FaUser, FaHandshake, FaSmile, FaCoffee, FaFire, FaHeart, FaGraduationCap } from "react-icons/fa";
import { PersonalityTrait } from "@/app/(pages)/my-businesses/dashboard/[id]/agent-config/deafualt_values";

interface PersonalitySectionProps {
  personalities: PersonalityTrait[];
  selectedPersonalities: string[];
  onTogglePersonality: (value: string) => void;
  t: (key: string) => string;
  isMobile?: boolean;
}

export default function PersonalitySection({ 
  personalities, 
  selectedPersonalities,
  onTogglePersonality, 
  t, 
  isMobile = false 
}: PersonalitySectionProps) {
  const selectedCount = selectedPersonalities.length;
  const maxSelections = 3;

  const renderPersonalityIcon = (iconName: string) => {
    const iconClasses = "w-4 h-4 sm:w-5 sm:h-5";
    
    switch (iconName) {
      case "handshake":
        return <FaHandshake className={`${iconClasses} text-blue-600`} />;
      case "smile":
        return <FaSmile className={`${iconClasses} text-yellow-500`} />;
      case "coffee":
        return <FaCoffee className={`${iconClasses} text-brown-600`} />;
      case "fire":
        return <FaFire className={`${iconClasses} text-orange-500`} />;
      case "heart":
        return <FaHeart className={`${iconClasses} text-red-500`} />;
      case "graduation-cap":
        return <FaGraduationCap className={`${iconClasses} text-purple-600`} />;
      default:
        return <FaUser className={`${iconClasses} text-gray-600`} />;
    }
  };

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <label className="block text-sm font-medium text-gray-700">
          {t("selectPersonalityTraits")}
        </label>
        <span className={`text-xs sm:text-sm font-medium ${
          selectedCount >= maxSelections ? 'text-red-600' : 'text-blue-600'
        }`}>
          {selectedCount}/{maxSelections} {t("selected")}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-gray-600 mb-3">
        {t("personalitySelectionLimit")}
      </p>
      <div className={isMobile ? "space-y-3" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"}>
        {personalities.map((personality) => {
          const isSelected = selectedPersonalities.includes(personality.value);
          const isDisabled = !isSelected && selectedCount >= maxSelections;
          
          return (
            <div key={personality.value} className={`border rounded-lg p-3 sm:p-4 transition-all duration-200 ${
              isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
            } ${isDisabled ? 'opacity-50 bg-gray-50' : ''}`}>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id={`personality-${personality.value}`}
                  checked={isSelected}
                  onChange={() => onTogglePersonality(personality.value)}
                  disabled={isDisabled}
                  className={`w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5 ${
                    isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'
                  }`}
                />
                <div className="flex items-start gap-2 sm:gap-3 flex-1 min-w-0">
                  <div className="flex-shrink-0 mt-0.5">
                    {renderPersonalityIcon(personality.icon)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <label 
                      htmlFor={`personality-${personality.value}`} 
                      className={`font-medium cursor-pointer block ${
                        isDisabled ? 'text-gray-500 cursor-not-allowed' : 'text-gray-900'
                      }`}
                    >
                      {personality.label}
                    </label>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{personality.description}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
} 