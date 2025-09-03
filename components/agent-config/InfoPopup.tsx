interface InfoPopupProps {
  title: string;
  content: string;
  open: boolean;
  onClose: () => void;
}

export default function InfoPopup({ title, content, open, onClose }: InfoPopupProps) {
  if (!open) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
        <button 
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" 
          onClick={onClose}
          aria-label="Close popup"
        >
          &times;
        </button>
        <h3 className="text-lg font-bold mb-2 text-black">{title}</h3>
        <div className="text-gray-700 text-sm">{content}</div>
      </div>
    </div>
  );
} 