import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  FileCheck2,
  FilePlus2,
  Hammer,
  Lock,
  Map,
  Mountain,
} from 'lucide-react';
import { useState } from 'react';
import { WORK_TYPE_OPTIONS } from '../data/pbtData';
import { UiCopy } from '../i18n/translations';
import {
  Language,
  PbtInfo,
  PbtStatus,
  SubmissionCategory,
  WorkType,
} from '../types/tittle';
import { PbtIcon, hasCustomPbtLogo } from './PbtIcon';

interface CategorySelectionPageProps {
  selectedPbt: PbtInfo;
  selectedWorkType: WorkType;
  language: Language;
  copy: UiCopy;
  onBackToPbtList: () => void;
  onChooseWorkType: (pbt: PbtInfo, workType: WorkType) => void;
  onSwitchToMbsa: () => void;
}

const STUDIO_IMAGE_SRC = '/src/assets/images/atelier_drafting_desk_1795891129510.jpg';
const MBSA_FIG02_IMAGE_SRC = '/src/assets/images/mbsa_fig02_gemini_f1ff06.jpeg';
const MBSJ_FIG02_IMAGE_SRC = '/src/assets/images/mbsj_fig02_gemini.jpeg';
const MPKJ_FIG02_IMAGE_SRC = '/src/assets/images/mpkj_fig02_gemini.jpeg';
const MBPJ_FIG02_IMAGE_SRC = '/src/assets/images/mbpj_fig02_gemini.jpeg';
const MPSEPANG_FIG02_IMAGE_SRC = '/src/assets/images/mpsepang_fig02_gemini.jpeg';

/** Sub-struktur paparan KEBENARAN MERANCANG untuk modul MBSA. */
const PLANNING_SUBSTRUCTURE = [
  'PENDIRIAN BANGUNAN',
  'SUSUNATUR',
  'PERUBAHAN MATERIAL',
  'LANJUTAN KELULUSAN KM',
  'PENGECUALIAN KEBENARAN MERANCANG (ExPA)',
] as const;

export function CategorySelectionPage({
  selectedPbt,
  selectedWorkType,
  language,
  copy,
  onBackToPbtList,
  onChooseWorkType,
  onSwitchToMbsa,
}: CategorySelectionPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<SubmissionCategory | null>(null);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const isPbtActive = selectedPbt.status === PbtStatus.AKTIF;
  const isMbsa = selectedPbt.kod === 'MBSA';
  const showPlanningStructure =
    selectedCategory === SubmissionCategory.KEBENARAN_MERANCANG && isMbsa;

  const categories: Array<{
    id: SubmissionCategory;
    num: string;
    title: string;
    desc: string;
    active: boolean;
  }> = [
    {
      id: SubmissionCategory.KEBENARAN_MERANCANG,
      num: '01',
      title: 'KEBENARAN MERANCANG',
      desc: copy.catPlanningDesc,
      active: isMbsa,
    },
    {
      id: SubmissionCategory.PELAN_BANGUNAN,
      num: '02',
      title: 'PELAN BANGUNAN',
      desc: copy.catBuildingDesc,
      active: true,
    },
    {
      id: SubmissionCategory.KERJA_TANAH,
      num: '03',
      title: 'KERJA TANAH',
      desc: copy.catEarthworksDesc,
      active: false,
    },
    {
      id: SubmissionCategory.JALAN_PARIT,
      num: '04',
      title: 'KERJA JALAN DAN PARIT',
      desc: copy.catRoadDrainDesc,
      active: false,
    },
  ];

  const getCategoryIcon = (cat: SubmissionCategory) => {
    switch (cat) {
      case SubmissionCategory.PELAN_BANGUNAN:
        return <Building2 className="h-5 w-5" aria-hidden="true" />;
      case SubmissionCategory.KERJA_TANAH:
        return <Mountain className="h-5 w-5" aria-hidden="true" />;
      case SubmissionCategory.JALAN_PARIT:
        return <Map className="h-5 w-5" aria-hidden="true" />;
      case SubmissionCategory.KEBENARAN_MERANCANG:
        return <ClipboardCheck className="h-5 w-5" aria-hidden="true" />;
    }
  };

  const getWorkIcon = (workType: WorkType) => {
    switch (workType) {
      case WorkType.CADANGAN_BARU:
        return <FilePlus2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case WorkType.TAMBAHAN_UBAHSUAI:
        return <Hammer className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case WorkType.PINDAAN_PELAN:
        return <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case WorkType.PERMIT_SEMENTARA:
        return <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case WorkType.BANGUNAN_SEMENTARA:
        return <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-10">
      {/* Bar Navigasi Atas */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0E0E0E]">
        <button
          type="button"
          onClick={onBackToPbtList}
          className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.backToPbtList}</span>
        </button>

        <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#525252]">
          {copy.step2CatBadge}
        </span>
      </div>

      {/* Grid 12-Kolum Utama */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolum Kiri (1–4): Kad PBT Dipilih & Figura Atelier Seni Bina */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border border-[#0E0E0E] bg-[#FFFFFF]">
            <div className="flex items-center justify-between border-b border-[#0E0E0E] bg-[#0E0E0E] px-5 py-3 text-[#FFFFFF]">
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em]">
                01 / {copy.selectedPbtLabel}
              </span>
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em]">
                {isPbtActive
                  ? copy.pbtActiveBadge
                  : language === 'ms'
                    ? selectedPbt.fasaLabel
                    : selectedPbt.fasaLabelEn}
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-start gap-4">
                <span
                  className={`flex h-14 w-14 items-center justify-center border shrink-0 overflow-hidden ${
                    hasCustomPbtLogo(selectedPbt.kod)
                      ? 'border-[#D4D4D0] bg-[#FFFFFF] p-1'
                      : 'border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E]'
                  }`}
                >
                  <PbtIcon iconKey={selectedPbt.iconKey} kod={selectedPbt.kod} className="h-6 w-6" />
                </span>
                <div>
                  <div className="font-mono-tech text-lg font-extrabold text-[#0E0E0E]">
                    {selectedPbt.kod}
                  </div>
                  <h1 className="font-display text-base font-bold leading-snug text-[#0E0E0E]">
                    {selectedPbt.namaPenuh}
                  </h1>
                </div>
              </div>

              <div className="border-t border-[#D4D4D0] pt-3 space-y-2 text-xs text-[#525252]">
                <p className="leading-relaxed">
                  {language === 'ms' ? selectedPbt.notaFormat : selectedPbt.notaFormatEn}
                </p>
                <div className="font-mono-tech text-[11px] font-bold text-[#0E0E0E]">
                  {copy.pbtRefPostcode} {selectedPbt.contohPoskod}
                </div>
              </div>
            </div>
          </div>

          {/* Figura Fotografi Meja Lukisan Arkitek */}
          <figure className="border border-[#0E0E0E] bg-[#FFFFFF]">
            <div className="aspect-[4/3] max-h-72 sm:max-h-80 w-full overflow-hidden bg-[#F4F4F1] flex items-center justify-center">
              {(() => {
                const figureSrc =
                  selectedPbt.kod === 'MBSA'
                    ? MBSA_FIG02_IMAGE_SRC
                    : selectedPbt.kod === 'MBSJ'
                      ? MBSJ_FIG02_IMAGE_SRC
                      : selectedPbt.kod === 'MPKj'
                        ? MPKJ_FIG02_IMAGE_SRC
                        : selectedPbt.kod === 'MBPJ'
                          ? MBPJ_FIG02_IMAGE_SRC
                          : selectedPbt.kod === 'MPSepang'
                            ? MPSEPANG_FIG02_IMAGE_SRC
                            : STUDIO_IMAGE_SRC;
                const figureAlt =
                  selectedPbt.kod === 'MBSA'
                    ? 'Ilustrasi arkitek AI dan pelan bangunan untuk modul MBSA'
                    : selectedPbt.kod === 'MBSJ'
                      ? 'Ilustrasi arkitek AI dan pelan bangunan untuk modul MBSJ'
                      : selectedPbt.kod === 'MPKj'
                        ? 'Ilustrasi arkitek AI dan pelan bangunan untuk modul MPKj'
                        : selectedPbt.kod === 'MBPJ'
                          ? 'Ilustrasi arkitek AI dan pelan bangunan untuk modul MBPJ'
                          : selectedPbt.kod === 'MPSepang'
                            ? 'Ilustrasi arkitek AI dan pelan bangunan untuk modul MPSepang'
                            : 'Lukisan pelan seni bina, pembaris skala dan model massa di studio arkitek';
                const isCustomPbtFigure =
                  selectedPbt.kod === 'MBSA' || selectedPbt.kod === 'MBSJ' || selectedPbt.kod === 'MPKj' || selectedPbt.kod === 'MBPJ' || selectedPbt.kod === 'MPSepang';
                return !studioImgFailed ? (
                  <img
                    key={figureSrc}
                    src={figureSrc}
                    alt={figureAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className={`h-full w-full object-contain ${isCustomPbtFigure ? '' : 'grayscale contrast-125'}`}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#525252]">
                    FIG. 02 · ARCHITECTURAL DRAFTING DESK
                  </div>
                );
              })()}
            </div>
            <figcaption className="flex items-center justify-between border-t border-[#0E0E0E] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525252]">
              <span>FIG. 02</span>
              <span>{selectedPbt.kod}</span>
            </figcaption>
          </figure>
        </aside>

        {/* Kolum Kanan (5–12): 4 Kategori & Struktur PELAN BANGUNAN */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-2 pb-4 border-b border-[#0E0E0E]">
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252]">
              02 / {copy.treeCategoryTitle} · KATEGORI
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
              {copy.catPageHeading}
            </h2>
            <p className="text-sm text-[#525252]">{copy.catPageSub}</p>
          </div>

          {/* Grid 4 Kategori Utama (Garisan Rambut Bersambung) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#0E0E0E] bg-[#FFFFFF]">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col justify-between border-r border-b border-[#0E0E0E] p-5 text-left transition-colors duration-150 cursor-pointer min-h-[156px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E] ${
                    isSelected
                      ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#0E0E0E] hover:bg-[#F4F4F1]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 w-full">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center border ${
                          isSelected
                            ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E0E0E]'
                            : 'border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E]'
                        }`}
                      >
                        {getCategoryIcon(cat.id)}
                      </span>
                      <span
                        className={`font-mono-tech text-xs font-bold ${
                          isSelected ? 'text-[#D4D4D0]' : 'text-[#737373]'
                        }`}
                      >
                        {cat.num}
                      </span>
                    </div>

                    <span
                      className={`font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 border ${
                        isSelected
                          ? 'border-[#FFFFFF] text-[#FFFFFF]'
                          : cat.active
                            ? 'border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF]'
                            : 'border-[#D4D4D0] bg-[#F4F4F1] text-[#525252]'
                      }`}
                    >
                      {cat.active ? copy.catActiveTag : copy.catPhase2Tag}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="font-mono-tech text-xs sm:text-sm font-extrabold tracking-tight">
                      {cat.title}
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isSelected ? 'text-[#D4D4D0]' : 'text-[#525252]'
                      }`}
                    >
                      {cat.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 03 / STRUKTUR HIERARKI PELAN BANGUNAN */}
          {selectedCategory === SubmissionCategory.PELAN_BANGUNAN && (
            <section className="border border-[#0E0E0E] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#D4D4D0]">
                <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E0E0E]">
                  03 / {copy.treeCategoryTitle}
                </div>
                <p className="text-xs text-[#525252]">{copy.treeSelectHint}</p>
              </div>

              <div>
                <div className="inline-flex items-center gap-2.5 border border-[#0E0E0E] bg-[#0E0E0E] px-4 py-2 text-[#FFFFFF]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-tech text-xs font-bold tracking-[0.08em]">
                    {copy.treeCategoryTitle}
                  </span>
                </div>

                {/* Struktur Cabang Garis 1px */}
                <div className="ml-4 pl-6 pt-4 border-l border-[#0E0E0E] space-y-3">
                  {WORK_TYPE_OPTIONS.map((opt, idx) => {
                    const isCurrentWork = selectedWorkType === opt.value && isPbtActive;
                    const summary = language === 'ms' ? opt.ringkasanMs : opt.ringkasanEn;

                    return (
                      <div key={opt.value} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-6 top-1/2 -translate-y-1/2 h-[1px] w-6 bg-[#0E0E0E]"
                        />

                        <button
                          type="button"
                          onClick={() => onChooseWorkType(selectedPbt, opt.value)}
                          className={`group w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border p-4 sm:p-5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                            !isPbtActive
                              ? 'border-[#D4D4D0] bg-[#F4F4F1] text-[#525252] hover:border-[#0E0E0E]'
                              : isCurrentWork
                                ? 'border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF]'
                                : 'border-[#0E0E0E] bg-[#FFFFFF] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF]'
                          }`}
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <span
                              className={`mt-0.5 flex h-9 w-9 items-center justify-center border shrink-0 ${
                                !isPbtActive
                                  ? 'border-[#D4D4D0] bg-[#FFFFFF] text-[#525252]'
                                  : isCurrentWork
                                    ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E0E0E]'
                                    : 'border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E] group-hover:border-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#0E0E0E]'
                              }`}
                            >
                              {getWorkIcon(opt.value)}
                            </span>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2 font-mono-tech text-xs sm:text-sm font-extrabold tracking-tight">
                                <span
                                  className={
                                    isCurrentWork && isPbtActive
                                      ? 'text-[#A3A3A3]'
                                      : 'text-[#737373] group-hover:text-[#A3A3A3]'
                                  }
                                >
                                  0{idx + 1}.
                                </span>
                                <span>{opt.kodRasmi}</span>
                              </div>
                              <div
                                className={`mt-1 text-xs leading-snug ${
                                  isCurrentWork && isPbtActive
                                    ? 'text-[#D4D4D0]'
                                    : 'text-[#525252] group-hover:text-[#D4D4D0]'
                                }`}
                              >
                                {summary}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 ${
                              !isPbtActive
                                ? 'border-[#D4D4D0] bg-[#FFFFFF] text-[#525252]'
                                : isCurrentWork
                                  ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E0E0E]'
                                  : 'border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E] group-hover:border-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#0E0E0E]'
                            }`}
                          >
                            {isPbtActive ? (
                              <>
                                <span>{copy.treeActionStart}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </>
                            ) : (
                              <>
                                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{copy.treeActionLocked}</span>
                              </>
                            )}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {!isPbtActive && (
                <div className="border border-[#0E0E0E] bg-[#F4F4F1] p-5 space-y-3">
                  <p className="text-xs leading-relaxed text-[#0E0E0E]">{copy.treeUpcomingNotice}</p>
                  <button
                    type="button"
                    onClick={onSwitchToMbsa}
                    className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#262626] cursor-pointer"
                  >
                    <span>{copy.treeUseMbsaBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </section>
          )}

          {showPlanningStructure && (
            <section className="border border-[#0E0E0E] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#D4D4D0]">
                <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E0E0E]">
                  03 / {copy.planningTreeTitle}
                </div>
                <p className="text-xs text-[#525252]">{copy.planningTreeHint}</p>
              </div>

              <div>
                <div className="inline-flex items-center gap-2.5 border border-[#0E0E0E] bg-[#0E0E0E] px-4 py-2 text-[#FFFFFF]">
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-tech text-xs font-bold tracking-[0.08em]">
                    {copy.planningTreeTitle}
                  </span>
                </div>

                {/* Struktur Cabang Garis 1px */}
                <div className="ml-4 pl-6 pt-4 border-l border-[#0E0E0E] space-y-3">
                  {PLANNING_SUBSTRUCTURE.map((label, idx) => (
                    <div key={label} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-6 top-1/2 -translate-y-1/2 h-[1px] w-6 bg-[#0E0E0E]"
                      />
                      <div className="flex items-center gap-3.5 border border-[#0E0E0E] bg-[#FFFFFF] p-4 sm:p-5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#0E0E0E] bg-[#F4F4F1] font-mono-tech text-xs font-bold text-[#0E0E0E]">
                          {idx + 1}.
                        </span>
                        <span className="font-mono-tech text-xs sm:text-sm font-extrabold tracking-tight text-[#0E0E0E]">
                          {label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {selectedCategory &&
            selectedCategory !== SubmissionCategory.PELAN_BANGUNAN &&
            !showPlanningStructure && (
            <section className="border border-[#0E0E0E] bg-[#F4F4F1] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>03 / {copy.catPhase2Tag}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#525252]">{copy.catPhase2Notice}</p>
              <button
                type="button"
                onClick={() => setSelectedCategory(SubmissionCategory.PELAN_BANGUNAN)}
                className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-4 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#262626] cursor-pointer"
              >
                <span>{copy.catSwitchToBuildingBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
