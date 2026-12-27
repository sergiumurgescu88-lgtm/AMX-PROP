import { FileText, Printer } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/businessPlanData';

interface FooterProps {
  lang: Language;
  content: LocalizedContent;
  onOpenMarkdown: () => void;
}

export default function Footer({
  lang,
  content,
  onOpenMarkdown,
}: FooterProps) {
  return (
    <footer className="border-t border-[#e4e2da] bg-[#f3f2ed]/70 py-10 md:py-14 pb-28 md:pb-14 no-print">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 md:pb-10 border-b border-[#e4e2da]">
          <div className="md:col-span-5">
            <p className="font-serif text-[22px] font-semibold tracking-[-0.02em] text-[#141412]" dir="ltr">
              AMX<span className="text-[#14532d]">prop</span>
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#52504a]">
              {content.meta.edition} · {content.meta.locationTag}
            </p>
            <p className="mt-1 font-mono text-[12px] text-[#6b6860]" dir="ltr">
              {content.meta.domain} · {content.meta.partnerInfra}
            </p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-y-2 gap-x-4 text-[14px] text-[#52504a]">
            <a href="#summary" className="min-h-[36px] flex items-center hover:text-[#141412]">
              {content.nav.summary}
            </a>
            <a href="#partnership" className="min-h-[36px] flex items-center hover:text-[#141412]">
              {content.nav.structure}
            </a>
            <a href="#financials" className="min-h-[36px] flex items-center hover:text-[#141412]">
              {content.nav.financials}
            </a>
            <a href="#marketing" className="min-h-[36px] flex items-center hover:text-[#141412]">
              {content.nav.marketing}
            </a>
            <a href="#roadmap" className="min-h-[36px] flex items-center hover:text-[#141412]">
              {content.nav.roadmap}
            </a>
            <a href="#risks" className="min-h-[36px] flex items-center hover:text-[#141412]">
              {content.nav.risks}
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onOpenMarkdown}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#14532d] bg-[#14532d] px-4 text-[13.5px] font-medium text-[#fbfbf9] hover:bg-[#0f4223] cursor-pointer"
            >
              <FileText className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>{content.nav.exportMd}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#d4d1c7] bg-[#fbfbf9] px-4 text-[13.5px] font-medium text-[#141412] hover:bg-[#f3f2ed] cursor-pointer"
            >
              <Printer className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span>{content.hero.pdfCta}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] leading-[1.6] text-[#6b6860]">
          <p className="max-w-[78ch]">{content.footer.note}</p>
          <p
            dir="ltr"
            className={`font-mono shrink-0 ${lang === 'ar' ? 'text-right sm:text-left' : ''}`}
          >
            {content.meta.documentDate}
          </p>
        </div>
      </div>
    </footer>
  );
}
