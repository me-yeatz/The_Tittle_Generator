import { ArrowUpRight, Globe, Home } from 'lucide-react';
import { UiCopy } from '../i18n/translations';
import { AppView, Language } from '../types/tittle';

interface HeaderProps {
  activeView: AppView;
  language: Language;
  copy: UiCopy;
  historyCount: number;
  onNavigate: (view: AppView) => void;
  onChangeLanguage: (lang: Language) => void;
  onLoadSample: () => void;
}

export function Header({
  activeView,
  language,
  copy,
  historyCount,
  onNavigate,
  onChangeLanguage,
  onLoadSample,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0E0E0E] bg-[#FFFFFF]/95 backdrop-blur-xs">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-y-3 lg:gap-x-4 py-3 lg:py-0 lg:min-h-[64px]">
          {/* Zon 1 (Kolum 1–2): Identiti & Fasa */}
          <div className="lg:col-span-2 flex items-center justify-between lg:justify-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-baseline gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E0E0E]"
            >
              <span className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#0E0E0E]">
                TITTLE
              </span>
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] text-[#525252]">
                / {copy.phaseTag}
              </span>
            </button>

            {/* Kawalan Bahasa Pantas untuk Skrin Mudah Alih */}
            <div className="flex lg:hidden items-center border border-[#0E0E0E]">
              <button
                type="button"
                onClick={() => onChangeLanguage('ms')}
                aria-pressed={language === 'ms'}
                className={`px-2.5 py-1 font-mono-tech text-[11px] font-bold cursor-pointer ${
                  language === 'ms' ? 'bg-[#0E0E0E] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#525252]'
                }`}
              >
                BM
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={language === 'en'}
                className={`border-l border-[#0E0E0E] px-2.5 py-1 font-mono-tech text-[11px] font-bold cursor-pointer ${
                  language === 'en' ? 'bg-[#0E0E0E] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#525252]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Zon 2 (Kolum 3–8): Navigasi Garis Rambut */}
          <nav
            aria-label="Navigasi Laman Web"
            className="lg:col-span-6 flex items-center gap-5 overflow-x-auto border-t border-[#D4D4D0] pt-2 lg:border-t-0 lg:pt-0 lg:h-full"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`relative inline-flex items-center gap-1.5 py-2 lg:py-5 text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                activeView === 'home'
                  ? 'text-[#0E0E0E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0E0E0E]'
                  : 'text-[#525252] hover:text-[#0E0E0E]'
              }`}
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.navHome}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('pengenalan')}
              className={`relative py-2 lg:py-5 text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                activeView === 'pengenalan'
                  ? 'text-[#0E0E0E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0E0E0E]'
                  : 'text-[#525252] hover:text-[#0E0E0E]'
              }`}
            >
              {copy.navIntro}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('generator')}
              className={`relative py-2 lg:py-5 text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                activeView === 'generator'
                  ? 'text-[#0E0E0E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0E0E0E]'
                  : 'text-[#525252] hover:text-[#0E0E0E]'
              }`}
            >
              {copy.navGenerator}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('direktori')}
              className={`relative py-2 lg:py-5 text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                activeView === 'direktori'
                  ? 'text-[#0E0E0E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0E0E0E]'
                  : 'text-[#525252] hover:text-[#0E0E0E]'
              }`}
            >
              {copy.navDirectory}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('sejarah')}
              className={`relative py-2 lg:py-5 text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                activeView === 'sejarah'
                  ? 'text-[#0E0E0E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0E0E0E]'
                  : 'text-[#525252] hover:text-[#0E0E0E]'
              }`}
            >
              {historyCount > 0 ? `${copy.navHistory} (${historyCount})` : copy.navHistory}
            </button>
          </nav>

          {/* Zon 3 (Kolum 9–12): Bahasa & Muat Contoh */}
          <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-3">
            <div
              role="group"
              aria-label="Language selection Malay or English"
              className="hidden lg:inline-flex items-center border border-[#0E0E0E] bg-[#FFFFFF]"
            >
              <span className="px-2.5 py-1.5 border-r border-[#D4D4D0] text-[#525252]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={() => onChangeLanguage('ms')}
                aria-pressed={language === 'ms'}
                className={`px-3 py-1.5 font-mono-tech text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'ms'
                    ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#525252] hover:text-[#0E0E0E]'
                }`}
              >
                BM
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={language === 'en'}
                className={`border-l border-[#0E0E0E] px-3 py-1.5 font-mono-tech text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#525252] hover:text-[#0E0E0E]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onLoadSample}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors duration-150 hover:bg-[#262626] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
            >
              <span>{copy.loadSample}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
