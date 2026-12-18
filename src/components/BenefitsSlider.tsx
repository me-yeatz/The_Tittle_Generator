import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ClipboardCheck,
  History,
  Languages,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { UiCopy } from '../i18n/translations';
import { Language } from '../types/tittle';

interface PromoPanelProps {
  language: Language;
  copy: UiCopy;
}

interface PromoSlideCopy {
  num: string;
  kicker: string;
  title: string;
  body: string;
}

const HERO_FALLBACK_IMAGE_SRC = '/src/assets/images/hero_fig01_tropical.jpeg';
const HERO_FALLBACK_RATIO = '2688 / 1512';

const SLIDE_ICONS: LucideIcon[] = [Building2, Workflow, ClipboardCheck, History, Languages];

interface PromoImage {
  src: string;
  alt: string;
  /** Nisbah asal imej supaya kad mengikut saiz penuh imej tanpa jalur putih. */
  ratio: string;
}

/**
 * Slot imej promo mengikut indeks slide.
 * Tambah entri di sini apabila imej promo seterusnya tersedia — panel teks akan
 * ditukar secara automatik kepada imej tanpa mengubah layout.
 */
const PROMO_IMAGES: Record<number, PromoImage> = {
  0: {
    src: '/src/assets/images/promo_smarter_project_titles.png',
    alt: 'TITTLE — Smarter Project Titles promotional banner',
    ratio: '1535 / 1024',
  },
  1: {
    src: '/src/assets/images/promo_slide_02.png',
    alt: 'TITTLE — promotional slide 02',
    ratio: '1535 / 1024',
  },
  2: {
    src: '/src/assets/images/promo_slide_03.png',
    alt: 'TITTLE — promotional slide 03',
    ratio: '1536 / 1024',
  },
};

/** Panel promo padat untuk kolum kanan hero — menggantikan FIG. 01 statik. */
export function PromoPanel({ language, copy }: PromoPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const slides: readonly PromoSlideCopy[] = copy.promoSlides;
  const total = slides.length;

  useEffect(() => {
    setImageFailed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (total < 2 || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [total, isPaused, prefersReducedMotion]);

  const goToSlide = (index: number) => setActiveIndex((index + total) % total);
  const activeSlide = slides[activeIndex] ?? slides[0];
  const ActiveIcon = SLIDE_ICONS[activeIndex] ?? Building2;
  const activeImage = PROMO_IMAGES[activeIndex];
  const counter = `${activeSlide.num} / ${String(total).padStart(2, '0')}`;

  return (
    <div
      className="flex h-full flex-col bg-[#F4F4F1]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget as Node | null;
        if (!nextTarget || !event.currentTarget.contains(nextTarget)) setIsPaused(false);
      }}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2.5">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
          {copy.promoHeading}
        </span>
        <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.12em] text-[#525252]">
          {counter}
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIndex}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full min-h-[260px] flex-col"
          >
            {activeImage && !imageFailed ? (
              <figure className="flex h-full flex-col justify-center bg-[#0E0E0E]">
                <div className="w-full overflow-hidden" style={{ aspectRatio: activeImage.ratio }}>
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    onError={() => setImageFailed(true)}
                    className="block h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#333333] bg-[#0E0E0E] px-4 py-2 font-mono-tech text-[9px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                  <span className="truncate">
                    {activeSlide.num} · {activeSlide.title}
                  </span>
                  <span>{activeSlide.kicker}</span>
                </figcaption>
              </figure>
            ) : activeImage && imageFailed ? (
              <figure className="flex h-full flex-col justify-center bg-[#0E0E0E]">
                <div className="w-full overflow-hidden" style={{ aspectRatio: HERO_FALLBACK_RATIO }}>
                  <img
                    src={HERO_FALLBACK_IMAGE_SRC}
                    alt="Fasad seni bina moden tropika Malaysia"
                    className="block h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#333333] bg-[#0E0E0E] px-4 py-2 font-mono-tech text-[9px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                  <span>FIG. 01 — TROPICAL CONCRETE &amp; TIMBER ELEVATION</span>
                  <span>SPEC 1:100</span>
                </figcaption>
              </figure>
            ) : (
              <div className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#525252]">
                  <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{activeSlide.kicker}</span>
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.025em] text-[#0E0E0E] sm:text-2xl">
                    {activeSlide.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#525252] sm:text-sm">
                    {activeSlide.body}
                  </p>
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#737373]">
                  {counter} · {copy.promoHeading}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2">
        <div
          className="flex items-center gap-0.5"
          role="group"
          aria-label={language === 'ms' ? 'Pilihan slide' : 'Slide controls'}
        >
          {slides.map((slide, index) => (
            <button
              key={slide.num}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`${copy.promoSlideLabel} ${slide.num}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className="flex h-7 w-7 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E]"
            >
              <span
                className={`h-1.5 w-1.5 border border-[#0E0E0E] ${
                  index === activeIndex ? 'bg-[#0E0E0E]' : 'bg-transparent'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex border border-[#0E0E0E]">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label={copy.promoPrev}
            className="flex h-7 w-8 items-center justify-center border-r border-[#0E0E0E] text-[#0E0E0E] transition-colors hover:bg-[#0E0E0E] hover:text-[#FFFFFF] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label={copy.promoNext}
            className="flex h-7 w-8 items-center justify-center text-[#0E0E0E] transition-colors hover:bg-[#0E0E0E] hover:text-[#FFFFFF] cursor-pointer"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
