import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PartnershipSection from './components/PartnershipSection';
import FinancialSection from './components/FinancialSection';
import MarketingSection from './components/MarketingSection';
import RoadmapSection from './components/RoadmapSection';
import RiskSection from './components/RiskSection';
import Footer from './components/Footer';
import MarkdownModal from './components/MarkdownModal';
import { CONTENT, type Language } from './data/businessPlanData';

const LANG_STORAGE_KEY = 'amxprop_lang_v1';

export default function App() {
  const [markdownOpen, setMarkdownOpen] = useState(false);
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title =
      lang === 'ar'
        ? 'AMXprop — خطة العمل التنفيذية | amteam.live'
        : 'AMXprop — Executive Business Plan | amteam.live';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [lang]);

  const content = CONTENT[lang];

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#fbfbf9] text-[#141412] selection:bg-[#14532d]/15 selection:text-[#141412]"
    >
      <Header
        lang={lang}
        onChangeLang={setLang}
        content={content}
        onOpenMarkdown={() => setMarkdownOpen(true)}
      />

      <main className="pb-24 md:pb-0">
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          content={content}
          onOpenMarkdown={() => setMarkdownOpen(true)}
        />
        <PartnershipSection lang={lang} content={content} />
        <FinancialSection lang={lang} content={content} />
        <MarketingSection lang={lang} content={content} />
        <RoadmapSection lang={lang} content={content} />
        <RiskSection lang={lang} content={content} />
      </main>

      <Footer
        lang={lang}
        content={content}
        onOpenMarkdown={() => setMarkdownOpen(true)}
      />

      <MarkdownModal
        open={markdownOpen}
        lang={lang}
        content={content}
        onClose={() => setMarkdownOpen(false)}
      />
    </div>
  );
}
