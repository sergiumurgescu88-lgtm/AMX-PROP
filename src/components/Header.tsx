import { useEffect, useState } from 'react';
import {
  FileText,
  BookOpen,
  Users,
  Calculator,
  Megaphone,
  Flag,
} from 'lucide-react';
import type { Language, LocalizedContent } from '../data/businessPlanData';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  content: LocalizedContent;
  onOpenMarkdown: () => void;
}

export default function Header({
  lang,
  onChangeLang,
  content,
  onOpenMarkdown,
}: HeaderProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('summary');

  const navLinks = [
    { id: 'summary', href: '#summary', label: content.nav.summary, icon: BookOpen },
    { id: 'partnership', href: '#partnership', label: content.nav.structure, icon: Users },
    { id: 'financials', href: '#financials', label: content.nav.financials, icon: Calculator },
    { id: 'marketing', href: '#marketing', label: content.nav.marketing, icon: Megaphone },
    { id: 'roadmap', href: '#roadmap', label: content.nav.roadmap, icon: Flag },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
      );

      let current = 'summary';
      for (const id of ['summary', 'partnership', 'financials', 'marketing', 'roadmap', 'risks']) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = id === 'risks' ? 'roadmap' : id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e4e2da] bg-[#fbfbf9]/95 backdrop-blur-sm no-print">
        <div className="mx-auto flex h-14 md:h-[68px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Wordmark */}
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-2 whitespace-nowrap text-[#141412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532d]/40"
          >
            <span className="font-serif text-lg md:text-[21px] font-semibold tracking-[-0.02em]" dir="ltr">
              AMX<span className="text-[#14532d]">prop</span>
            </span>
          </a>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label={content.meta.edition}
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {navLinks.map((link) => {
              const active = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap text-[14px] font-medium transition-colors py-1 border-b-2 ${
                    active
                      ? 'border-[#14532d] text-[#141412]'
                      : 'border-transparent text-[#52504a] hover:text-[#141412]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (plus compact mobile EN/AR quick toggle) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeLang(lang === 'en' ? 'ar' : 'en')}
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#d4d1c7] bg-[#f3f2ed] px-2.5 text-[12px] font-semibold text-[#141412] active:bg-[#e4e2da]"
              aria-label={content.nav.languageLabel}
            >
              {lang === 'en' ? 'العربية' : 'EN'}
            </button>

            <button
              type="button"
              onClick={onOpenMarkdown}
              className="inline-flex min-h-[44px] md:min-h-[38px] items-center gap-2 whitespace-nowrap border border-[#14532d] bg-[#14532d] px-3.5 md:px-4 text-[13px] font-medium text-[#fbfbf9] transition-colors hover:bg-[#0f4223] active:bg-[#0b311a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532d]/40 cursor-pointer"
            >
              <FileText className="h-4 w-4 md:h-3.5 md:w-3.5 shrink-0" strokeWidth={1.75} />
              <span className="hidden sm:inline">{content.nav.exportMd}</span>
              <span className="sm:hidden" dir="ltr">.md</span>
            </button>
          </div>
        </div>

        {/* Reading-depth hairline progress indicator */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-[#14532d] transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Fixed Mobile Bottom Tab Bar (Thumb-zone navigation, 5 destinations) */}
      <nav
        aria-label={content.meta.edition}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#e4e2da] bg-[#fbfbf9]/98 backdrop-blur-md pb-safe no-print"
      >
        <div className="grid grid-cols-5 h-14">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 transition-colors active:bg-[#f3f2ed] ${
                  active ? 'text-[#14532d]' : 'text-[#6b6860]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.2 : 1.7} />
                <span className="text-[11px] font-medium leading-none truncate max-w-full">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
