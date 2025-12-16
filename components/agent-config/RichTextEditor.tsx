import { useState, useRef } from "react";
import { Bold, Italic, List, Link as LinkIcon, Eye, Edit2 } from "lucide-react";
import { cn } from "@/app/lib/utils";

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
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const formatText = (format: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    let formattedText = '';
    let cursorOffset = 0;

    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        cursorOffset = 2;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        cursorOffset = 1;
        break;
      case 'list':
        formattedText = `\n- ${selectedText}`;
        cursorOffset = 3;
        break;
      case 'link':
        formattedText = `[${selectedText}](url)`;
        cursorOffset = 1; 
        break;
      default:
        formattedText = selectedText;
    }
    
    const newValue = value.substring(0, start) + formattedText + value.substring(end);
    onChange(newValue);

    // Restore focus and selection
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + cursorOffset, end + cursorOffset);
    }, 0);
  };

  const renderMarkdown = (text: string) => {
    if (!text) return { __html: '<span class="text-slate-500 italic">Empty content</span>' };

    const html = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="text-indigo-300">$1</em>')
      .replace(/^-\s+(.*)$/gm, '<li class="ml-4 list-disc marker:text-indigo-500">$1</li>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-indigo-400 underline decoration-indigo-500/30 hover:text-indigo-300 transition-colors">$1</a>')
      .replace(/\n/g, '<br>');

    return { __html: html };
  };

  return (
    <div className={cn(
        "group flex flex-col border rounded-xl overflow-hidden transition-all duration-200",
        hasError 
            ? "border-red-500/50 bg-red-950/10 focus-within:ring-2 focus-within:ring-red-500/20" 
            : "border-slate-800 bg-slate-950 focus-within:border-indigo-500/50 focus-within:ring-4 focus-within:ring-indigo-500/10"
    )}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-2 py-1.5 border-b border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => formatText('bold')}
            disabled={isPreview}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            title={t("bold")}
          >
            <Bold size={16} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => formatText('italic')}
            disabled={isPreview}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            title={t("italic")}
          >
            <Italic size={16} />
          </button>
          <div className="w-px h-4 bg-slate-800 mx-1" />
          <button
            type="button"
            onClick={() => formatText('list')}
            disabled={isPreview}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            title={t("list")}
          >
            <List size={16} />
          </button>
          <button
            type="button"
            onClick={() => formatText('link')}
            disabled={isPreview}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            title={t("link")}
          >
            <LinkIcon size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsPreview(!isPreview)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors",
            isPreview 
                ? "bg-indigo-600 text-white hover:bg-indigo-500" 
                : "text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10"
          )}
        >
          {isPreview ? (
            <>
              <Edit2 size={12} /> {t("edit")}
            </>
          ) : (
            <>
              <Eye size={12} /> {t("preview")}
            </>
          )}
        </button>
      </div>

      {/* Editor / Preview Area */}
      <div className="relative min-h-[120px]">
        {isPreview ? (
          <div 
            className="w-full p-4 prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed break-words"
            dangerouslySetInnerHTML={renderMarkdown(value)}
          />
        ) : (
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={rows}
            className="w-full h-full p-4 bg-transparent text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none resize-y"
            maxLength={maxLength}
          />
        )}
      </div>

      {/* Footer / Character Count */}
      {maxLength && !isPreview && (
        <div className="px-3 py-1.5 bg-slate-900/30 border-t border-slate-800 flex justify-end">
            <span className={cn(
                "text-[10px] font-mono",
                value.length >= maxLength ? "text-red-400" : "text-slate-500"
            )}>
                {value.length} / {maxLength}
            </span>
        </div>
      )}
    </div>
  );
}