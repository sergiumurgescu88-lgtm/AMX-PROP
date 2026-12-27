import { useEffect, useMemo, useState } from 'react';
import { X, Copy, Check, Download, Printer } from 'lucide-react';
import {
  generateFullMarkdownPlan,
  type Language,
  type LocalizedContent,
} from '../data/businessPlanData';

interface MarkdownModalProps {
  open: boolean;
  lang: Language;
  content: LocalizedContent;
  onClose: () => void;
}

export default function MarkdownModal({
  open,
  lang,
  content,
  onClose,
}: MarkdownModalProps) {
  const [copied, setCopied] = useState(false);

  const markdownContent = useMemo(() => generateFullMarkdownPlan(lang), [lang]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = markdownContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = content.modal.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#141412]/55 sm:p-6 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="markdown-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] sm:max-h-[86vh] w-full max-w-[900px] flex-col border border-[#e4e2da] bg-[#fbfbf9] shadow-2xl rounded-t-2xl sm:rounded-none overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile drag affordance handle */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1">
          <div className="h-1 w-10 rounded-full bg-[#d4d1c7]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#e4e2da] px-5 sm:px-6 py-4">
          <div className="min-w-0">
            <h2
              id="markdown-modal-title"
              dir="ltr"
              className={`font-serif text-[18px] sm:text-[20px] font-medium text-[#141412] truncate ${
                lang === 'ar' ? 'text-right' : 'text-left'
              }`}
            >
              {content.modal.fileName}
            </h2>
            <p className="mt-0.5 text-[12.5px] sm:text-[13px] text-[#6b6860]">
              {content.modal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.modal.closeAria}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#e4e2da] text-[#52504a] hover:bg-[#f3f2ed] hover:text-[#141412] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#e4e2da] bg-[#f3f2ed]/75 px-5 sm:px-6 py-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 bg-[#14532d] px-4 text-[13px] font-medium text-[#fbfbf9] hover:bg-[#0f4223] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
                <span>{content.modal.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{content.modal.copy}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 border border-[#d4d1c7] bg-[#fbfbf9] px-4 text-[13px] font-medium text-[#141412] hover:bg-[#f3f2ed] cursor-pointer"
          >
            <Download className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>{content.modal.download}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => window.print(), 120);
            }}
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#d4d1c7] bg-[#fbfbf9] px-4 text-[13px] font-medium text-[#141412] hover:bg-[#f3f2ed] cursor-pointer"
          >
            <Printer className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>{content.modal.pdf}</span>
          </button>
        </div>

        {/* Markdown Preview Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          <pre
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="whitespace-pre-wrap break-words font-mono text-[12.5px] sm:text-[13px] leading-[1.7] text-[#141412]"
          >
            {markdownContent}
          </pre>
        </div>
      </div>
    </div>
  );
}
