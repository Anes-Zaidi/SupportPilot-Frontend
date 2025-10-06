import { Plus } from "lucide-react";

interface CreateKeyButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isCreating?: boolean;
  className?: string;
}

export const CreateKeyButton = ({ 
  onClick, 
  disabled = false, 
  isCreating = false,
  className = ""
}: CreateKeyButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed ${className}`}
    >
      {isCreating ? (
        <>
          <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Creating...
        </>
      ) : (
        <>
          <Plus className="w-4 h-4 mr-2" />
          Create API Key
        </>
      )}
    </button>
  );
};

