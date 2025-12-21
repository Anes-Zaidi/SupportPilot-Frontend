import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { SectionHeader } from "./BusinessDetails";

interface AccordionSectionProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  icon?: React.ComponentType<any> ;
  className?: string;
}

export default function AccordionSection({ 
  title, 
  children, 
  isOpen, 
  onToggle, 
  icon: Icon,
  className,
}: AccordionSectionProps) {
  return (
    <div className={`${className} bg-slate-700 rounded-xl shadow-sm border border-gray-300  overflow-hidden`}>
      <button
        onClick={onToggle}
        className="w-full p-4 sm:p-6 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset hover:bg-slate-600 transition-colors"
        aria-expanded={isOpen}
        aria-controls={`accordion-${title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <SectionHeader
          title={title}
          icon={Icon ? <Icon className="text-indigo-400 w-5 h-5 shrink-0" /> : null}
        />
        {isOpen ? (
          <FaChevronUp className="text-gray-400 w-4 h-4 sm:w-5 sm:h-5 transition-transform" />
        ) : (
          <FaChevronDown className="text-gray-400 w-4 h-4 sm:w-5 sm:h-5 transition-transform" />
        )}
      </button>
      <div
        id={`accordion-${title.toLowerCase().replace(/\s+/g, '-')}`}
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 sm:px-6 pb-4 sm:pb-6">
          {children}
        </div>
      </div>
    </div>
  );
} 