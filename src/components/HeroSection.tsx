import { ArrowDownRight, FileText, Printer, Globe } from 'lucide-react';
import {
  HERO_IMAGE,
  type Language,
  type LocalizedContent,
} from '../data/businessPlanData';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  content: LocalizedContent;
  onOpenMarkdown: () => void;
}

export default function HeroSection({
  lang,
  onChangeLang,
  content,
  onOpenMarkdown,
}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#e4e2da]">
      {/* Broadsheet Document Metadata Strip + Prominent EN / العربية Switcher */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-6 md:pt-10 pb-6 md:pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e4e2da] pb-4 mb-6 md:mb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] md:text-[13px] text-[#52504a]">
            <span className="font-medium text-[#141412]">{content.meta.edition}</span>
            <span className="text-[#c9c6bc]">·</span>
            <span>{content.meta.locationTag}</span>
            <span className="text-[#c9c6bc] hidden sm:inline">·</span>
            <span className="font-mono text-[12px] tabular-nums hidden sm:inline" dir="ltr">
              {content.meta.domain}
            </span>
          </div>

          {/* Instant EN / UAE Arabic Segmented Toggle */}
          <div
            role="group"
            aria-label={content.nav.languageLabel}
            className="inline-flex w-full sm:w-auto items-center border border-[#d4d1c7] bg-[#f3f2ed] p-0.5 self-start sm:self-auto"
          >
            <Globe className="mx-2 h-3.5 w-3.5 text-[#52504a] shrink-0 hidden sm:block" strokeWidth={1.75} />
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`flex-1 sm:flex-none min-h-[40px] sm:min-h-[32px] px-4 text-[13px] font-medium transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#14532d] text-[#fbfbf9]'
                  : 'text-[#52504a] hover:text-[#141412]'
              }`}
              aria-pressed={lang === 'en'}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              className={`flex-1 sm:flex-none min-h-[40px] sm:min-h-[32px] px-4 text-[13px] font-medium transition-colors cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[#14532d] text-[#fbfbf9]'
                  : 'text-[#52504a] hover:text-[#141412]'
              }`}
              aria-pressed={lang === 'ar'}
              dir="rtl"
            >
              العربية (الإمارات)
            </button>
          </div>
        </div>

        {/* Hero Typography & Institutional Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[clamp(2rem,7vw,4rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141412]">
              {content.hero.title}
            </h1>
            <p className="mt-5 max-w-[60ch] text-[15px] md:text-[17px] leading-[1.65] text-[#52504a]">
              {content.hero.subtitle}
            </p>

            {/* Mobile-first full-width stacked CTAs -> inline row on sm+ */}
            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 no-print">
              <a
                href="#financials"
                className="inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-2 bg-[#14532d] px-5 text-[14px] font-medium text-[#fbfbf9] transition-colors hover:bg-[#0f4223] active:bg-[#0b311a]"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              </a>

              <button
                type="button"
                onClick={onOpenMarkdown}
                className="inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-2 border border-[#d4d1c7] bg-[#fbfbf9] px-5 text-[14px] font-medium text-[#141412] transition-colors hover:bg-[#f3f2ed] cursor-pointer"
              >
                <FileText className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>{content.hero.secondaryCta}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="hidden sm:inline-flex min-h-[44px] items-center justify-center gap-2 px-4 text-[14px] font-medium text-[#52504a] transition-colors hover:text-[#141412] cursor-pointer"
              >
                <Printer className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>{content.hero.pdfCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <div className="relative overflow-hidden border border-[#e4e2da] bg-[#f3f2ed] aspect-[16/10] sm:aspect-[16/9]">
                <img
                  src={HERO_IMAGE}
                  alt={content.hero.fig1Caption}
                  className="h-full w-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <figcaption className="mt-2 text-[12px] leading-[1.45] text-[#6b6860]">
                {content.hero.fig1Caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Key Figures Strip: 2×2 on mobile, 4-column broadsheet strip on desktop */}
        <div className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#e4e2da] divide-y lg:divide-y-0 divide-[#e4e2da]">
          {content.hero.keyFigures.map((item, idx) => (
            <div
              key={item.label}
              className={`py-5 md:py-7 px-3 sm:px-5 lg:px-6 ${
                idx % 2 === 1 ? 'border-s border-[#e4e2da] lg:border-s' : 'lg:border-s lg:first:border-s-0'
              } ${idx < 2 ? 'lg:border-b-0' : ''}`}
            >
              <p
                dir="ltr"
                className={`font-mono text-[clamp(1.25rem,4vw,1.85rem)] font-medium tracking-[-0.02em] text-[#141412] tabular-nums ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              >
                {item.value}
              </p>
              <p className="mt-1.5 text-[13px] md:text-[14px] font-medium text-[#141412] leading-snug">
                {item.label}
              </p>
              <p className="mt-1 text-[12px] leading-[1.45] text-[#6b6860]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Chapter 01 — Executive Summary */}
      <div
        id="summary"
        className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 md:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#14532d]">
              {content.chapter1.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#141412]">
              {content.chapter1.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#52504a]">
              {content.chapter1.lead}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              <div className="border-t border-[#e4e2da] pt-4 md:pt-5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  {content.chapter1.visionLabel}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#141412]">
                  {content.chapter1.vision}
                </p>
              </div>
              <div className="border-t border-[#e4e2da] pt-4 md:pt-5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  {content.chapter1.missionLabel}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#141412]">
                  {content.chapter1.mission}
                </p>
              </div>
            </div>

            <div className="border-t border-[#e4e2da] pt-4 md:pt-5">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                {content.chapter1.contextLabel}
              </h3>
              <p className="mt-2.5 max-w-[68ch] text-[15px] leading-[1.68] text-[#141412]">
                {content.chapter1.whyNow}
              </p>
            </div>

            <blockquote className="bg-[#f3f2ed] border border-[#e4e2da] p-5 md:p-8">
              <p className="font-serif text-[18px] md:text-[22px] leading-[1.5] text-[#141412]">
                “{content.chapter1.quote}”
              </p>
              <footer className="mt-3 text-[12px] md:text-[13px] font-medium text-[#52504a]">
                — {content.chapter1.quoteCaption}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
