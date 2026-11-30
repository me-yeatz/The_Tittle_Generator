import { ArrowUpRight, Copy, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { WORK_TYPE_OPTIONS } from '../data/pbtData';
import { UiCopy } from '../i18n/translations';
import { Language, ProjectHistoryItem, WorkType } from '../types/tittle';

interface HistoryViewProps {
  items: ProjectHistoryItem[];
  language: Language;
  copy: UiCopy;
  onCopy: (text: string, label?: string) => void;
  onLoadItem: (item: ProjectHistoryItem) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
  onGoToGenerator: () => void;
}

export function HistoryView({
  items,
  language,
  copy,
  onCopy,
  onLoadItem,
  onDeleteItem,
  onClearAll,
  onGoToGenerator,
}: HistoryViewProps) {
  const [query, setQuery] = useState('');
  const [workFilter, setWorkFilter] = useState<'semua' | WorkType>('semua');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesType = workFilter === 'semua' || item.jenisKerja === workFilter;
      const matchesQuery =
        !q ||
        item.tajukPenuh.toLowerCase().includes(q) ||
        item.formData.namaPemilik.toLowerCase().includes(q) ||
        item.formData.noLot.toLowerCase().includes(q) ||
        item.formData.namaJalan.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [items, query, workFilter]);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === 'ms' ? 'ms-MY' : 'en-MY', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const getWorkLabel = (workType: WorkType) => {
    const found = WORK_TYPE_OPTIONS.find((opt) => opt.value === workType);
    if (!found) return workType;
    return language === 'ms' ? found.labelMs : found.labelEn;
  };

  return (
    <div className="border border-[#0E0E0E] bg-[#FFFFFF]">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0E0E0E] p-6 sm:p-8 bg-[#F4F4F1]">
        <div className="space-y-2">
          <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252]">
            01 / {copy.histSticker}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
            {copy.histHeading}
          </h1>
          <p className="text-sm text-[#525252]">{copy.histSub}</p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] transition-colors hover:bg-[#B91C1C] hover:border-[#B91C1C] hover:text-[#FFFFFF] cursor-pointer whitespace-nowrap"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.histClearAll}</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-16 px-6 text-center max-w-md mx-auto">
          <h2 className="font-display text-lg font-extrabold text-[#0E0E0E]">
            {copy.histEmptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[#525252]">{copy.histEmptyDesc}</p>
          <button
            type="button"
            onClick={onGoToGenerator}
            className="mt-6 inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#262626] cursor-pointer"
          >
            <span>{copy.histEmptyCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0E0E0E]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.histSearchPlaceholder}
                className="swiss-input w-full pl-4 pr-10 py-2.5 text-sm font-medium"
              />
            </div>

            <div
              className="flex flex-wrap items-center border-t border-l border-[#0E0E0E]"
              role="group"
              aria-label="Filter Work Type"
            >
              <button
                type="button"
                onClick={() => setWorkFilter('semua')}
                className={`border-r border-b border-[#0E0E0E] px-3.5 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                  workFilter === 'semua'
                    ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#0E0E0E] hover:bg-[#F4F4F1]'
                }`}
              >
                {copy.histFilterAll} ({items.length})
              </button>
              {WORK_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setWorkFilter(opt.value)}
                  className={`border-r border-b border-[#0E0E0E] px-3.5 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                    workFilter === opt.value
                      ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#0E0E0E] hover:bg-[#F4F4F1]'
                  }`}
                >
                  {language === 'ms' ? opt.labelMs : opt.labelEn}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#525252] border-t border-[#D4D4D0]">
              {copy.histNoMatch}
            </div>
          ) : (
            <div className="divide-y divide-[#0E0E0E] border-t border-[#0E0E0E]">
              {filteredItems.map((item, idx) => (
                <article key={item.id} className="py-6 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525252]">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono-tech">
                      <span className="font-bold text-[#737373]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="font-bold text-[#0E0E0E]">{item.pbtKod}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0E0E0E]">
                        {getWorkLabel(item.jenisKerja)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.jumlahAksara} {copy.histCharsUnit}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#737373]">
                      {formatDate(item.createdAt)}
                    </span>
                  </div>

                  <p className="font-mono-tech text-xs sm:text-sm font-medium leading-relaxed text-[#0E0E0E] bg-[#F4F4F1] border border-[#D4D4D0] p-4">
                    {item.tajukPenuh}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#525252]">
                      {copy.histOwnerLabel}{' '}
                      <strong className="font-bold text-[#0E0E0E]">
                        {item.formData.namaPemilik}
                      </strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onCopy(item.tajukPenuh, copy.toastCopiedHistory)}
                        className="inline-flex items-center gap-1.5 border border-[#0E0E0E] bg-[#FFFFFF] px-3.5 py-1.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.histCopy}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onLoadItem(item)}
                        className="inline-flex items-center gap-1.5 border border-[#0E0E0E] bg-[#0E0E0E] px-3.5 py-1.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#262626] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{copy.histLoad}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        aria-label={copy.histDeleteLabel}
                        className="inline-flex items-center justify-center border border-[#D4D4D0] p-2 text-[#525252] hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
