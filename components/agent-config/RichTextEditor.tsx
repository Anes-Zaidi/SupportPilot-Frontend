import { useState } from "react";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  rows?: number;
  t: (key: string) => string;
  maxLength?: number;
  hasError?: boolean;
}

export default function RichTextEditor({ 
  value, 
  onChange, 
  placeholder, 
  hasError,
  maxLength,
  rows = 3, 
  t 
}: RichTextEditorProps) {
  const [isPreview, setIsPreview] = useState(false);

  const formatText = (format: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    let formattedText = '';
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        break;
      case 'list':
        formattedText = `- ${selectedText}`;
        break;
      case 'link':
        formattedText = `[${selectedText}](url)`;
        break;
      default:
        formattedText = selectedText;
    }
    
    const newValue = value.substring(0, start) + formattedText + value.substring(end);
    onChange(newValue);
  };

  const renderMarkdown = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^-\s+(.*)$/gm, '<li>$1</li>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-blue-600 underline">$1</a>')
      .replace(/\n/g, '<br>');
  };

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
      <div className="flex flex-wrap border-b bg-gray-50">
        <div className="flex flex-wrap">
          <button
            onClick={() => formatText('bold')}
            className="px-2 sm:px-3 py-2 text-xs sm:text-sm font-bold hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            title={t("bold")}
          >
            B
          </button>
          <button
            onClick={() => formatText('italic')}
            className="px-2 sm:px-3 py-2 text-xs sm:text-sm italic hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            title={t("italic")}
          >
            I
          </button>
          <button
            onClick={() => formatText('list')}
            className="px-2 sm:px-3 py-2 text-xs sm:text-sm hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            title={t("list")}
          >
            •
          </button>
          <button
            onClick={() => formatText('link')}
            className="px-2 sm:px-3 py-2 text-xs sm:text-sm hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            title={t("link")}
          >
            🔗
          </button>
        </div>
        <div className="flex-1"></div>
        <button
          onClick={() => setIsPreview(!isPreview)}
          className="px-2 sm:px-3 py-2 text-xs sm:text-sm text-blue-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          {isPreview ? t("edit") : t("preview")}
        </button>
      </div>
      {isPreview ? (
        <div 
          className="p-3 min-h-[120px] prose prose-sm max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }}
        />
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className={`w-full p-3 text-sm text-gray-800 focus:outline-none resize-y min-h-[120px] ${hasError ? 'border-red-500' : ''}`}
          maxLength={maxLength}
          
        />
      )}
    </div>
  );
} 