import { ArrowUpRight, MapPin } from 'lucide-react';
import { SELANGOR_PBTS } from '../data/pbtData';
import { UiCopy } from '../i18n/translations';
import { Language } from '../types/tittle';

interface PbtDirectoryViewProps {
  language: Language;
  copy: UiCopy;
  onUseMbsa: () => void;
}

export function PbtDirectoryView({ copy, onUseMbsa }: PbtDirectoryViewProps) {
  return (
    <div className="space-y-10">
      {/* 01 / DIREKTORI 12 PBT SELANGOR */}
      <section className="border border-[#0E0E0E] bg-[#FFFFFF]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0E0E0E] p-6 sm:p-8 bg-[#F4F4F1]">
          <div className="space-y-2">
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252]">
              01 / {copy.dirSticker}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
              {copy.dirHeading}
            </h1>
            <p className="text-sm text-[#525252] max-w-2xl">{copy.dirSub}</p>
          </div>
          <button
            type="button"
            onClick={onUseMbsa}
            className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#262626] cursor-pointer whitespace-nowrap"
          >
            <span>{copy.dirUseMbsa}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Jadual 12 PBT Selangor dengan Alamat Rasmi PBT */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#0E0E0E] bg-[#FFFFFF] font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em] text-[#0E0E0E]">
                <th className="py-3.5 px-6">{copy.dirColCode}</th>
                <th className="py-3.5 px-4">{copy.dirColName}</th>
                <th className="py-3.5 px-4">{copy.dirColPostcode}</th>
                <th className="py-3.5 px-6">{copy.dirColAddress}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4D4D0] text-sm">
              {SELANGOR_PBTS.map((pbt) => (
                <tr key={pbt.kod} className="hover:bg-[#F4F4F1] transition-colors">
                  <td className="py-4 px-6 font-mono-tech text-xs font-bold text-[#0E0E0E] whitespace-nowrap">
                    {pbt.kod}
                  </td>
                  <td className="py-4 px-4 font-semibold text-[#0E0E0E] whitespace-nowrap">
                    {pbt.namaPenuh}
                  </td>
                  <td className="py-4 px-4 font-mono-tech text-xs text-[#525252] whitespace-nowrap">
                    {pbt.contohPoskod}
                  </td>
                  <td className="py-4 px-6 text-xs text-[#0E0E0E] min-w-[300px]">
                    <span className="inline-flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 mt-0.5 text-[#525252] shrink-0" aria-hidden="true" />
                      <span className="leading-relaxed">{pbt.alamat}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 02 / RUJUKAN STRUKTUR TEMPLATE MBSA */}
      <section className="border border-[#0E0E0E] bg-[#FFFFFF]">
        <div className="bg-[#0E0E0E] border-b border-[#0E0E0E] px-6 py-5 sm:px-8 text-[#FFFFFF]">
          <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#A3A3A3]">
            02 / SPEC TEMPLATE
          </div>
          <h2 className="mt-1 font-display text-xl font-extrabold">{copy.dirSpecHeading}</h2>
          <p className="mt-1 text-xs text-[#D4D4D0]">{copy.dirSpecSub}</p>
        </div>

        <div className="divide-y divide-[#D4D4D0]">
          <div className="p-6 sm:px-8">
            <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#0E0E0E] mb-2">
              01 · CADANGAN BARU
            </div>
            <p className="font-mono-tech text-xs leading-relaxed text-[#525252]">
              CADANGAN PEMBINAAN SEBUAH [JENIS BANGUNAN] [TINGKAT] TINGKAT DI ATAS LOT [NO LOT], [NO RUMAH jika ada], JALAN [NAMA JALAN], [NAMA TAMAN jika ada], SEKSYEN [SEKSYEN], [POSKOD] SHAH ALAM, SELANGOR DARUL EHSAN UNTUK [NAMA PEMILIK]
            </p>
          </div>
          <div className="p-6 sm:px-8">
            <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#0E0E0E] mb-2">
              02 · TAMBAHAN DAN PINDAAN
            </div>
            <p className="font-mono-tech text-xs leading-relaxed text-[#525252]">
              CADANGAN TAMBAHAN DAN PINDAAN KEPADA [JENIS RUMAH] [BILANGAN TINGKAT] TINGKAT SEDIA ADA DI NO. [NO RUMAH], JALAN [NAMA JALAN], [NAMA TAMAN], SEKSYEN [NO SEK], [POSKOD] SHAH ALAM, SELANGOR DARUL EHSAN UNTUK [NAMA PEMILIK / PENYEWA BANGUNAN]
            </p>
          </div>
          <div className="p-6 sm:px-8">
            <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#0E0E0E] mb-2">
              03 · PINDAAN PELAN LULUS
            </div>
            <p className="font-mono-tech text-xs leading-relaxed text-[#525252]">
              CADANGAN PINDAAN KEPADA PELAN [JENIS BANGUNAN] [TINGKAT] TINGKAT YANG SEDIA ADA DI ATAS LOT [NO LOT], [NO RUMAH jika ada], JALAN [NAMA JALAN], [NAMA TAMAN jika ada], SEKSYEN [SEKSYEN], [POSKOD] SHAH ALAM, SELANGOR DARUL EHSAN UNTUK [NAMA PEMILIK]
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
