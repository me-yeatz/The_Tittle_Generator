import { AlertCircle, Check, CheckCircle2, Copy, Layers } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_PRESETS, WORK_TYPE_OPTIONS } from '../data/pbtData';
import { UiCopy } from '../i18n/translations';
import { GeneratedTitleResult, Language, SamplePreset, WorkType } from '../types/tittle';

interface TitleOutputPanelProps {
  result: GeneratedTitleResult;
  jenisKerja: WorkType;
  pbtKod: string;
  language: Language;
  copy: UiCopy;
  onCopy: (text: string, label?: string) => void;
  onSelectPreset: (preset: SamplePreset) => void;
}

type PreviewMode = 'single' | 'cad';

export function TitleOutputPanel({
  result,
  jenisKerja,
  pbtKod,
  language,
  copy,
  onCopy,
  onSelectPreset,
}: TitleOutputPanelProps) {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('single');
  const [copiedMode, setCopiedMode] = useState<'single' | 'cad' | null>(null);

  const workOption = WORK_TYPE_OPTIONS.find((item) => item.value === jenisKerja);
  const workLabel = workOption
    ? language === 'ms'
      ? workOption.labelMs
      : workOption.labelEn
    : 'Cadangan Baru';

  const isWithinCadLimit = result.jumlahAksara <= 240;

  const handleCopyClick = (mode: 'single' | 'cad') => {
    const textToCopy = mode === 'single' ? result.tajukPenuh : result.barisCad.join('\n');
    onCopy(textToCopy, mode === 'single' ? copy.toastCopied : copy.toastCopiedMtext);
    setCopiedMode(mode);
    window.setTimeout(() => {
      setCopiedMode((prev) => (prev === mode ? null : prev));
    }, 1800);
  };

  return (
    <div className="space-y-8">
      {/* 01 / PANEL UTAMA TAJUK PELAN RASMI */}
      <div className="border border-[#0E0E0E] bg-[#FFFFFF]">
        {/* Kepala Panel */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0E0E0E] px-6 py-4 bg-[#F4F4F1]">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#525252]">
              01 / {copy.outSticker} · {pbtKod} · {copy.outBuildingPlan}
            </div>
            <h2 className="mt-0.5 font-display text-lg font-extrabold text-[#0E0E0E]">
              {workLabel}
            </h2>
          </div>

          {/* Kawalan Mod Paparan */}
          <div
            className="inline-flex border border-[#0E0E0E] bg-[#FFFFFF]"
            role="group"
            aria-label="Preview Mode"
          >
            <button
              type="button"
              onClick={() => setPreviewMode('single')}
              className={`px-3.5 py-1.5 font-mono-tech text-xs font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                previewMode === 'single'
                  ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#525252] hover:text-[#0E0E0E]'
              }`}
            >
              {copy.outModeFull}
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('cad')}
              className={`border-l border-[#0E0E0E] px-3.5 py-1.5 font-mono-tech text-xs font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                previewMode === 'cad'
                  ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#525252] hover:text-[#0E0E0E]'
              }`}
            >
              {copy.outModeCad}
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Status Pengesahan Medan */}
          <div className="flex items-center justify-between gap-3 text-xs pb-4 border-b border-[#D4D4D0]">
            {result.validation.isValid ? (
              <div className="flex items-center gap-2 text-[#0E0E0E]">
                <CheckCircle2 className="h-4 w-4 text-[#0E0E0E] shrink-0" aria-hidden="true" />
                <span className="font-semibold">{copy.outValidComplete}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-[#B91C1C]">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {copy.outValidMissing}{' '}
                  <strong className="font-bold">
                    {result.validation.missingFields
                      .map((m) => (language === 'ms' ? m.labelMs : m.labelEn))
                      .join(', ')}
                  </strong>
                </span>
              </div>
            )}
          </div>

          {/* Blok Title Block Monograf Berkontras Tinggi */}
          <div className="border border-[#0E0E0E] bg-[#F4F4F1] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0E0E0E] font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#525252]">
              <span>{copy.outBoxLabel}</span>
              <span>{copy.outBoxHint}</span>
            </div>

            {previewMode === 'single' ? (
              <p className="font-mono-tech text-sm sm:text-base font-semibold leading-relaxed tracking-[0.01em] text-[#0E0E0E] break-words select-all">
                {result.tajukPenuh}
              </p>
            ) : (
              <div className="space-y-2 select-all" aria-label={copy.outModeCad}>
                {result.barisCad.map((line, idx) => (
                  <div
                    key={`${idx}-${line}`}
                    className="flex items-baseline gap-4 border-b border-dashed border-[#D4D4D0] pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono-tech text-[11px] font-bold text-[#737373] w-6 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.01em] text-[#0E0E0E]">
                      {line}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {language === 'en' && (
            <p className="font-mono-tech text-[11px] text-[#525252]">{copy.outMalayTitleNote}</p>
          )}

          {/* Jalur Metrik CAD Monokrom */}
          <div className="border border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF] grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#333333]">
            <div className="p-4 sm:p-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                {copy.outMetricChars}
              </div>
              <div className="mt-1 font-mono-tech text-xl font-bold">{result.jumlahAksara}</div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                {copy.outMetricWords}
              </div>
              <div className="mt-1 font-mono-tech text-xl font-bold">{result.jumlahPerkataan}</div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                {copy.outMetricLines}
              </div>
              <div className="mt-1 font-mono-tech text-xl font-bold">
                {result.barisCad.length} {copy.outLinesUnit}
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                {copy.outMetricLimit}
              </div>
              <div className="mt-1.5 font-mono-tech text-xs font-bold text-[#FFFFFF] leading-snug">
                {isWithinCadLimit ? copy.outLimitOk : copy.outLimitLong}
              </div>
            </div>
          </div>

          {/* Butang Salin ke Papan Klip */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleCopyClick('single')}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-5 py-3 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors duration-150 hover:bg-[#262626] cursor-pointer min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
            >
              {copiedMode === 'single' ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copiedMode === 'single' ? copy.outCopiedBtn : copy.outCopyBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyClick('cad')}
              className="inline-flex items-center justify-center gap-2 border border-[#0E0E0E] bg-[#FFFFFF] px-5 py-3 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] transition-colors duration-150 hover:bg-[#0E0E0E] hover:text-[#FFFFFF] cursor-pointer min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
            >
              {copiedMode === 'cad' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedMode === 'cad' ? copy.outCopiedMtext : copy.outCopyMtext}</span>
            </button>
          </div>

          {/* 02 / SEMAKAN LOGIK PINTAR */}
          <div className="pt-4 border-t border-[#0E0E0E]">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#0E0E0E] mb-4">
              02 / {copy.outSmartChecks}
            </h3>
            <ul className="divide-y divide-[#D4D4D0] border-t border-[#D4D4D0]">
              {result.notaLogik.map((nota) => (
                <li
                  key={nota.labelMs}
                  className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs leading-relaxed"
                >
                  <span className="font-mono-tech font-bold text-[#0E0E0E] shrink-0">
                    {language === 'ms' ? nota.labelMs : nota.labelEn}
                  </span>
                  <span className="text-[#525252] sm:text-right">
                    {language === 'ms' ? nota.detailMs : nota.detailEn}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 03 / TEMPLAT PROJEK MBSA */}
      <div className="border border-[#0E0E0E] bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#D4D4D0]">
          <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
            03 / {copy.outQuickSamplesHeading}
          </h3>
          <span className="font-mono-tech text-[11px] text-[#737373]">
            {copy.outQuickSamplesHint}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#0E0E0E]">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className="group border-r border-b border-[#0E0E0E] bg-[#FFFFFF] p-4 text-left transition-colors duration-150 hover:bg-[#0E0E0E] hover:text-[#FFFFFF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E]"
            >
              <span className="block text-xs font-bold text-[#0E0E0E] group-hover:text-[#FFFFFF] truncate">
                {language === 'ms' ? preset.labelMs : preset.labelEn}
              </span>
              <span className="mt-1 block font-mono-tech text-[11px] text-[#525252] group-hover:text-[#D4D4D0] truncate">
                {language === 'ms' ? preset.ringkasanMs : preset.ringkasanEn}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
