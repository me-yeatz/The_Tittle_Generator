import { ArrowUpRight, BookOpen, Building2, FileText, Folder, History, Home } from 'lucide-react';
import { UiCopy } from '../i18n/translations';
import { AppView } from '../types/tittle';

interface HeaderProps {
  activeView: AppView;
  copy: UiCopy;
  historyCount: number;
  savedFolderCount: number;
  onNavigate: (view: AppView) => void;
  onLoadSample: () => void;
}

export function Header({
  activeView,
  copy,
  historyCount,
  savedFolderCount,
  onNavigate,
  onLoadSample,
}: HeaderProps) {
  const navItems: Array<{ view: AppView; label: string; icon: typeof Home }> = [
    { view: 'home', label: copy.navHome, icon: Home },
    { view: 'pengenalan', label: copy.navIntro, icon: BookOpen },
    { view: 'templat-surat', label: copy.navGenerator, icon: FileText },
    {
      view: 'save-folder',
      label: savedFolderCount > 0 ? `SAVE FOLDER (${savedFolderCount})` : 'SAVE FOLDER',
      icon: Folder,
    },
    { view: 'direktori', label: copy.navDirectory, icon: Building2 },
    {
      view: 'sejarah',
      label: historyCount > 0 ? `${copy.navHistory} (${historyCount})` : copy.navHistory,
      icon: History,
    },
  ];

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#0E0E0E] bg-[#FFFFFF]/95 backdrop-blur-xs">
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
          </div>

          {/* Zon 2 (Kolum 3–10): Navigasi Garis Rambut */}
          <nav
            aria-label="Navigasi Laman Web"
            className="lg:col-span-8 flex items-center lg:justify-between gap-2 overflow-x-auto border-t border-[#D4D4D0] pt-2 lg:border-t-0 lg:pt-0 lg:h-full"
          >
            {navItems.map(({ view, label, icon: Icon }) => {
              const isActive = activeView === view;
              return (
                <button
                  key={view}
                  type="button"
                  onClick={() => onNavigate(view)}
                  className={`relative inline-flex items-center justify-center gap-2 px-2.5 py-2.5 lg:py-5 text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                    isActive
                      ? 'text-[#0E0E0E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0E0E0E]'
                      : 'text-[#525252] hover:text-[#0E0E0E]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zon 3 (Kolum 11–12): Muat Contoh */}
          <div className="lg:col-span-2 flex items-center justify-end">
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
