import { ArrowUpRight, Folder, Trash2 } from 'lucide-react';
import { Language, SavedSuratProfile } from '../types/tittle';

interface SaveFolderViewProps {
  profiles: SavedSuratProfile[];
  language: Language;
  onLoadProfile: (profile: SavedSuratProfile) => void;
  onDeleteProfile: (id: string) => void;
  onClearAll: () => void;
  onGoToTemplates: () => void;
}

export function SaveFolderView({
  profiles,
  language,
  onLoadProfile,
  onDeleteProfile,
  onClearAll,
  onGoToTemplates,
}: SaveFolderViewProps) {
  const isMs = language === 'ms';

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(isMs ? 'ms-MY' : 'en-MY', {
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

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-8">
      {/* Tajuk Halaman */}
      <div className="border-b border-[#0E0E0E] pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 border border-[#0E0E0E] bg-[#0E0E0E] px-2.5 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF]">
            <Folder className="h-3 w-3" aria-hidden="true" />
            <span>SAVE FOLDER</span>
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0E0E0E]">
            {isMs ? 'Maklumat Surat Tersimpan' : 'Saved Letter Details'}
          </h1>
          <p className="max-w-2xl text-sm text-[#525252]">
            {isMs
              ? 'Semua butiran Isian Pantas yang disimpan dipaparkan di sini. Klik Guna untuk memuatkan terus ke Templat Surat tanpa perlu menaip semula.'
              : 'All saved Quick-Fill details appear here. Click Load to apply them directly into Official Letter Templates without retyping.'}
          </p>
        </div>

        {profiles.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isMs ? 'Padam Semua' : 'Clear All'}</span>
          </button>
        )}
      </div>

      {/* Keadaan Kosong */}
      {profiles.length === 0 ? (
        <div className="border border-[#0E0E0E] bg-[#F4F4F1] p-10 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#0E0E0E] bg-[#FFFFFF]">
            <Folder className="h-5 w-5 text-[#0E0E0E]" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#0E0E0E]">
              {isMs ? 'Tiada maklumat tersimpan lagi' : 'No saved details yet'}
            </h2>
            <p className="mx-auto max-w-md text-xs text-[#525252]">
              {isMs
                ? 'Pergi ke TEMPLAT SURAT, isi maklumat di bahagian Isian Pantas Maklumat Surat, kemudian tekan butang SAVE.'
                : 'Go to TEMPLAT SURAT, fill in Quick-Fill Letter Details, and click the SAVE button.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToTemplates}
            className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] text-[#FFFFFF] hover:bg-[#262626] cursor-pointer"
          >
            <span>{isMs ? 'Buka Templat Surat' : 'Open Letter Templates'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="border border-[#0E0E0E] bg-[#FFFFFF] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#0E0E0E] bg-[#0E0E0E] px-5 py-3 text-[#FFFFFF]">
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.08em] truncate">
                    {profile.fields.pbtKod} · {profile.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#D4D4D0] shrink-0">
                    {formatDate(profile.createdAt)}
                  </span>
                </div>

                <dl className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 text-xs">
                  <div>
                    <dt className="font-mono-tech text-[10px] font-bold uppercase text-[#525252]">
                      {isMs ? 'Rujukan Kami' : 'Our Ref.'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0E0E0E]">
                      {profile.fields.rujukanKami || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[10px] font-bold uppercase text-[#525252]">
                      {isMs ? 'Tarikh' : 'Date'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0E0E0E]">
                      {profile.fields.tarikh || '—'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono-tech text-[10px] font-bold uppercase text-[#525252]">
                      {isMs ? 'Tajuk Projek' : 'Project Title'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0E0E0E] break-words">
                      {profile.fields.namaProjek || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[10px] font-bold uppercase text-[#525252]">
                      {isMs ? 'Nama Pemilik' : 'Owner Name'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0E0E0E]">
                      {profile.fields.namaPemilik || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[10px] font-bold uppercase text-[#525252]">
                      {isMs ? 'Perunding (PSP)' : 'Consultant (PSP)'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0E0E0E]">
                      {profile.fields.namaPerunding || '—'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono-tech text-[10px] font-bold uppercase text-[#525252]">
                      {isMs ? 'Nama Firma' : 'Firm Name'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0E0E0E]">
                      {profile.fields.namaFirma || '—'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#D4D4D0] bg-[#F4F4F1] px-5 py-3">
                <button
                  type="button"
                  onClick={() => onDeleteProfile(profile.id)}
                  className="inline-flex items-center gap-1.5 border border-[#D4D4D0] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[11px] font-bold uppercase text-[#525252] hover:border-[#0E0E0E] hover:text-[#0E0E0E] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isMs ? 'Padam' : 'Delete'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onLoadProfile(profile)}
                  className="inline-flex items-center gap-1.5 border border-[#0E0E0E] bg-[#0E0E0E] px-4 py-1.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#262626] cursor-pointer"
                >
                  <span>{isMs ? 'Guna dalam Templat' : 'Load to Templates'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
