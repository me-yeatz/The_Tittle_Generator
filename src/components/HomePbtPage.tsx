import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { SELANGOR_PBTS } from '../data/pbtData';
import { UiCopy } from '../i18n/translations';
import { Language, PbtInfo, PbtStatus } from '../types/tittle';
import { PbtIcon, hasCustomPbtLogo } from './PbtIcon';

interface HomePbtPageProps {
  language: Language;
  copy: UiCopy;
  onSelectPbt: (pbt: PbtInfo) => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/hero_monograph_facade_1795891129636.jpg';

export function HomePbtPage({ language, copy, onSelectPbt }: HomePbtPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const heroInitial = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 };
  const heroAnimate = { opacity: 1, y: 0 };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12 space-y-12">
      {/* 01 / BAHAGIAN HERO MONOGRAF SENI BINA: "Welcome to Tittle" */}
      <motion.section
        initial={heroInitial}
        animate={heroAnimate}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        aria-labelledby="welcome-hero-heading"
        className="border border-[#0E0E0E] bg-[#FFFFFF]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Kolum Kiri (1–6): Tipografi Editorial Swiss */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-10 border-b lg:border-b-0 lg:border-r border-[#0E0E0E]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D4D4D0]">
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E0E0E]">
                01 / {copy.heroSticker}
              </span>
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-[#525252]">
                {copy.step1Badge}
              </span>
            </div>

            <div className="space-y-5">
              <motion.h1
                id="welcome-hero-heading"
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.035em] text-[#0E0E0E] leading-[1.02]"
              >
                {copy.heroTitle}
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base font-normal leading-relaxed text-[#525252] max-w-xl"
              >
                {copy.heroSubtitle}
              </motion.p>
            </div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-3 border-t border-[#D4D4D0] pt-5 gap-4"
            >
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#737373]">
                  {language === 'ms' ? 'NEGERI' : 'REGION'}
                </div>
                <div className="mt-1 font-mono-tech text-xs sm:text-sm font-bold text-[#0E0E0E]">
                  SELANGOR
                </div>
              </div>
              <div className="border-l border-[#D4D4D0] pl-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#737373]">
                  {language === 'ms' ? 'DIREKTORI' : 'DIRECTORY'}
                </div>
                <div className="mt-1 font-mono-tech text-xs sm:text-sm font-bold text-[#0E0E0E]">
                  12 PBT
                </div>
              </div>
              <div className="border-l border-[#D4D4D0] pl-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#737373]">
                  {language === 'ms' ? 'MODUL AKTIF' : 'ACTIVE'}
                </div>
                <div className="mt-1 font-mono-tech text-xs sm:text-sm font-bold text-[#0E0E0E]">
                  MBSA
                </div>
              </div>
            </motion.div>
          </div>

          {/* Kolum Kanan (7–12): Fotografi Seni Bina Penuh (Full-Bleed Monograph) */}
          <div className="lg:col-span-6 relative flex flex-col bg-[#F4F4F1] min-h-[260px] sm:min-h-[340px]">
            <div className="relative flex-1 overflow-hidden">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Fasad seni bina moden tropika Malaysia dalam monokrom kontras tinggi"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover grayscale contrast-125"
                />
              ) : (
                <div className="flex h-full min-h-[260px] items-center justify-center bg-[#F4F4F1] p-8 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#525252]">
                  TITTLE ARCHITECTURAL MONOGRAPH · SELANGOR
                </div>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2.5 font-mono-tech text-[10px] font-medium uppercase tracking-[0.12em] text-[#525252]">
              <span>FIG. 01 — TROPICAL CONCRETE &amp; TIMBER ELEVATION</span>
              <span>SPEC 1:100</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 02 / SENARAI PBT SELANGOR SAHAJA */}
      <motion.section
        aria-labelledby="pbt-list-heading"
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        {/* Pengepala Indeks Bernombor 12-Kolum */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 pb-4 border-b border-[#0E0E0E]">
          <div className="lg:col-span-7 flex items-baseline gap-4">
            <span className="font-mono-tech text-sm sm:text-base font-bold text-[#0E0E0E]">
              02
            </span>
            <h2
              id="pbt-list-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]"
            >
              {copy.pbtGridHeading}
            </h2>
          </div>
          <p className="lg:col-span-5 lg:text-right font-mono-tech text-xs text-[#525252]">
            {copy.pbtGridSub}
          </p>
        </div>

        {/* Grid 12-Kolum Garisan Rambut Bersambung (Hairline Architectural Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#0E0E0E] bg-[#FFFFFF]">
          {SELANGOR_PBTS.map((pbt, index) => {
            const isReady = pbt.status === PbtStatus.AKTIF;
            const phaseLabel = language === 'ms' ? pbt.fasaLabel : pbt.fasaLabelEn;
            const hasLogo = hasCustomPbtLogo(pbt.kod);
            const itemNum = String(index + 1).padStart(2, '0');

            return (
              <button
                key={pbt.kod}
                type="button"
                onClick={() => onSelectPbt(pbt)}
                className="group flex flex-col justify-between border-r border-b border-[#0E0E0E] bg-[#FFFFFF] p-6 text-left transition-colors duration-150 hover:bg-[#0E0E0E] hover:text-[#FFFFFF] cursor-pointer min-h-[210px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E]"
              >
                {/* Baris Atas: Nombor Indeks + Status */}
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center border shrink-0 overflow-hidden transition-colors ${
                        hasLogo
                          ? 'border-[#D4D4D0] bg-[#FFFFFF] p-1 group-hover:border-[#FFFFFF]'
                          : 'border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E] group-hover:border-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#0E0E0E]'
                      }`}
                    >
                      <PbtIcon iconKey={pbt.iconKey} kod={pbt.kod} className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-[11px] font-bold text-[#737373] group-hover:text-[#D4D4D0]">
                      {itemNum}
                    </span>
                  </div>

                  <span
                    className={`font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 border ${
                      isReady
                        ? 'border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF] group-hover:border-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#0E0E0E]'
                        : 'border-[#D4D4D0] bg-[#F4F4F1] text-[#525252] group-hover:border-[#525252] group-hover:bg-transparent group-hover:text-[#D4D4D0]'
                    }`}
                  >
                    {isReady ? copy.pbtActiveShort : phaseLabel}
                  </span>
                </div>

                {/* Tengah: Kod & Nama Penuh PBT */}
                <div className="mt-6">
                  <div className="font-mono-tech text-lg font-extrabold tracking-tight text-[#0E0E0E] group-hover:text-[#FFFFFF]">
                    {pbt.kod}
                  </div>
                  <div className="mt-1 text-xs font-medium leading-snug text-[#525252] group-hover:text-[#D4D4D0]">
                    {pbt.namaPenuh}
                  </div>
                </div>

                {/* Bawah: Poskod Rujukan & Tindakan */}
                <div className="mt-6 pt-3 border-t border-[#D4D4D0] group-hover:border-[#333333] flex items-center justify-between text-xs">
                  <span className="font-mono-tech text-[11px] text-[#737373] group-hover:text-[#A3A3A3]">
                    {pbt.contohPoskod}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] group-hover:text-[#FFFFFF]">
                    <span>{copy.pbtOpenBtn}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
