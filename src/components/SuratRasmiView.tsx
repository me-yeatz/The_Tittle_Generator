import { Check, Copy, FileDown, RotateCcw, Save, Search, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SELANGOR_PBTS } from '../data/pbtData';
import { SURAT_RASMI_TEMPLATES } from '../data/suratTemplates';
import {
  Language,
  PbtInfo,
  SuratCategory,
  SuratQuickFillFields,
  SuratRasmiTemplate,
} from '../types/tittle';

interface SuratRasmiViewProps {
  language: Language;
  fields: SuratQuickFillFields;
  onChangeFields: (fields: SuratQuickFillFields) => void;
  onSaveProfile: (fields: SuratQuickFillFields) => void;
  onCopy: (text: string, toastLabel: string) => void;
}

function getTodayMalayDate(): string {
  const now = new Date();
  const months = [
    'Januari',
    'Februari',
    'Mac',
    'April',
    'Mei',
    'Jun',
    'Julai',
    'Ogos',
    'September',
    'Oktober',
    'November',
    'Disember',
  ];
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

function getTodayShortMalayDate(): string {
  const now = new Date();
  const shortMonths = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGOS', 'SEP', 'OKT', 'NOV', 'DIS'];
  return `${now.getDate()} ${shortMonths[now.getMonth()]} ${now.getFullYear()}`;
}

function formatPbtAddressLines(pbt: PbtInfo): string {
  if (pbt.kod === 'MBSA') {
    return [
      'Tingkat 8, Wisma MBSA, Persiaran Perbandaran,',
      '40000, Shah Alam,',
      'SELANGOR DARUL EHSAN, MALAYSIA',
    ].join('\n');
  }
  return `${pbt.alamat},\nMALAYSIA`;
}

function resolveTemplateText(template: SuratRasmiTemplate, fields: SuratQuickFillFields): string {
  const selectedPbt = SELANGOR_PBTS.find((p) => p.kod === fields.pbtKod) || SELANGOR_PBTS[0];
  const replacements: Record<string, string> = {
    '{{RUJUKAN_KAMI}}': fields.rujukanKami.trim() || '[No. Rujukan Firma]',
    '{{TARIKH}}': fields.tarikh.trim() || '[Insert Date]',
    '{{TARIKH_RINGKAS}}': getTodayShortMalayDate(),
    '{{PBT_NAMA}}': `${selectedPbt.namaPenuh} (${selectedPbt.kod})`,
    '{{PBT_ALAMAT}}': formatPbtAddressLines(selectedPbt),
    '{{NAMA_PROJEK}}': (fields.namaProjek.trim() || '[TAJUK PROJEK / NO. LOT & ALAMAT]').toUpperCase(),
    '{{NAMA_PEMILIK}}': (fields.namaPemilik.trim() || '[NAMA PEMILIK / SYARIKAT]').toUpperCase(),
    '{{NAMA_PERUNDING}}': (fields.namaPerunding.trim() || '[NAMA ARKITEK / PERUNDING PSP]').toUpperCase(),
    '{{NAMA_FIRMA}}': (fields.namaFirma.trim() || '[NAMA FIRMA PERUNDING]').toUpperCase(),
  };

  let output = template.kandungan;
  for (const [token, value] of Object.entries(replacements)) {
    output = output.split(token).join(value);
  }
  return output;
}

export function SuratRasmiView({
  language,
  fields,
  onChangeFields,
  onSaveProfile,
  onCopy,
}: SuratRasmiViewProps) {
  const isMs = language === 'ms';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | SuratCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(SURAT_RASMI_TEMPLATES[0].id);

  const updateField = <K extends keyof SuratQuickFillFields>(
    key: K,
    value: SuratQuickFillFields[K],
  ) => {
    onChangeFields({ ...fields, [key]: value });
  };

  const activeTemplate = useMemo(
    () => SURAT_RASMI_TEMPLATES.find((t) => t.id === selectedId) || SURAT_RASMI_TEMPLATES[0],
    [selectedId],
  );

  const resolvedDefaultText = useMemo(
    () => resolveTemplateText(activeTemplate, fields),
    [activeTemplate, fields],
  );

  const [editedText, setEditedText] = useState<string>(resolvedDefaultText);
  const [isCustomEdited, setIsCustomEdited] = useState(false);
  const [copiedJustNow, setCopiedJustNow] = useState(false);
  const [generatedJustNow, setGeneratedJustNow] = useState(false);

  useEffect(() => {
    if (!isCustomEdited) {
      setEditedText(resolvedDefaultText);
    }
  }, [resolvedDefaultText, isCustomEdited]);

  const handleSelectTemplate = (id: string) => {
    setSelectedId(id);
    setIsCustomEdited(false);
  };

  const handleReset = () => {
    setIsCustomEdited(false);
    setEditedText(resolvedDefaultText);
  };

  const handleGenerate = () => {
    setIsCustomEdited(false);
    setEditedText(resolveTemplateText(activeTemplate, fields));
    setGeneratedJustNow(true);
    window.setTimeout(() => setGeneratedJustNow(false), 1800);
  };

  const handleCopyLetter = () => {
    onCopy(
      editedText,
      isMs ? 'Surat rasmi disalin ke papan keratan' : 'Official letter copied to clipboard',
    );
    setCopiedJustNow(true);
    window.setTimeout(() => setCopiedJustNow(false), 1800);
  };

  const handleExportPdf = () => {
    window.print();
  };

  const categories: Array<{ id: 'all' | SuratCategory; labelMs: string; labelEn: string }> = [
    { id: 'all', labelMs: 'Semua', labelEn: 'All' },
    { id: 'permohonan', labelMs: 'Permohonan Pelan', labelEn: 'Plan Submission' },
    { id: 'pindaan', labelMs: 'Pindaan & Lanjutan', labelEn: 'Amendment & Extension' },
    { id: 'permit', labelMs: 'Permit & Sementara', labelEn: 'Permit & Temporary' },
    { id: 'ccc', labelMs: 'CCC & Pengesahan', labelEn: 'CCC & Certification' },
    { id: 'pentadbiran', labelMs: 'Rayuan & Pentadbiran', labelEn: 'Appeal & Admin' },
  ];

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SURAT_RASMI_TEMPLATES.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.kategori === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.kod.toLowerCase().includes(q) ||
        item.tajukMs.toLowerCase().includes(q) ||
        item.tajukEn.toLowerCase().includes(q) ||
        item.ringkasanMs.toLowerCase().includes(q) ||
        item.ringkasanEn.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <div className="no-print mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-8">
        {/* Tajuk Halaman */}
        <div className="border-b border-[#0E0E0E] pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block border border-[#0E0E0E] bg-[#0E0E0E] px-2.5 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF]">
              {isMs ? 'TEMPLAT SURAT RASMI PBT' : 'OFFICIAL PBT LETTER TEMPLATES'}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0E0E0E]">
              {isMs ? 'Senarai Templat Surat Rasmi' : 'Official Letter Templates'}
            </h1>
            <p className="max-w-2xl text-sm text-[#525252]">
              {isMs
                ? 'Pilih templat surat rasmi di bawah, isi butiran ringkas jika perlu, kemudian salin terus atau eksport ke PDF (saiz A4).'
                : 'Select an official letter template below, optionally fill in key details, then copy-paste or export cleanly to A4 PDF.'}
            </p>
          </div>

          {/* Carian pantas */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525252]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isMs ? 'Cari templat surat...' : 'Search letter templates...'}
              className="swiss-input w-full py-2 pl-9 pr-3 text-sm"
            />
          </div>
        </div>

        {/* Penapis Kategori */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`border px-3 py-1.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF]'
                    : 'border-[#D4D4D0] bg-[#FFFFFF] text-[#525252] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
                }`}
              >
                {isMs ? cat.labelMs : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Susun Atur 2 Kolum: Senarai Templat (4) + Editor & Pratonton (8) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolum Kiri: Senarai Templat */}
          <aside className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#0E0E0E] pb-2">
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#525252]">
                {isMs ? 'PILIH TEMPLAT' : 'SELECT TEMPLATE'}
              </span>
              <span className="font-mono-tech text-[11px] font-bold text-[#0E0E0E]">
                {filteredTemplates.length} / {SURAT_RASMI_TEMPLATES.length}
              </span>
            </div>

            {filteredTemplates.length === 0 ? (
              <div className="border border-[#D4D4D0] bg-[#F4F4F1] p-6 text-center text-xs text-[#525252]">
                {isMs ? 'Tiada templat sepadan ditemui.' : 'No matching templates found.'}
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredTemplates.map((item) => {
                  const isSelected = item.id === activeTemplate.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectTemplate(item.id)}
                      className={`w-full text-left border p-4 transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF]'
                          : 'border-[#D4D4D0] bg-[#FFFFFF] text-[#0E0E0E] hover:border-[#0E0E0E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em] ${
                            isSelected ? 'text-[#D4D4D0]' : 'text-[#525252]'
                          }`}
                        >
                          {item.kod} · {isMs ? item.kategoriMs : item.kategoriEn}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-display text-sm font-bold leading-snug">
                        {isMs ? item.tajukMs : item.tajukEn}
                      </h2>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isSelected ? 'text-[#D4D4D0]' : 'text-[#525252]'
                        }`}
                      >
                        {isMs ? item.ringkasanMs : item.ringkasanEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          {/* Kolum Kanan: Isi Pantas + Editor Surat + Tindakan Salin & Eksport PDF */}
          <div className="lg:col-span-8 space-y-5">
            {/* Panel Isi Pantas (Pilihan) */}
            <div className="border border-[#0E0E0E] bg-[#F4F4F1] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4D4D0] pb-2.5">
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.08em] text-[#0E0E0E]">
                  {isMs ? 'ISIAN PANTAS MAKLUMAT SURAT (PILIHAN)' : 'QUICK-FILL LETTER DETAILS (OPTIONAL)'}
                </span>
                <span className="font-mono-tech text-[11px] text-[#525252]">
                  {isMs ? 'Auto-kemas kini ke dalam surat' : 'Auto-updates into the letter'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className="block font-mono-tech text-[11px] font-bold uppercase text-[#525252] mb-1">
                    {isMs ? 'PBT Penerima' : 'Recipient PBT'}
                  </label>
                  <select
                    value={fields.pbtKod}
                    onChange={(e) => updateField('pbtKod', e.target.value)}
                    className="swiss-input w-full px-3 py-1.5 text-xs"
                  >
                    {SELANGOR_PBTS.map((pbt) => (
                      <option key={pbt.kod} value={pbt.kod}>
                        {pbt.kod} — {pbt.namaPenuh}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] font-bold uppercase text-[#525252] mb-1">
                    {isMs ? 'Rujukan Kami' : 'Our Ref.'}
                  </label>
                  <input
                    type="text"
                    value={fields.rujukanKami}
                    onChange={(e) => updateField('rujukanKami', e.target.value)}
                    placeholder="Cth: ARK/2026/014"
                    className="swiss-input w-full px-3 py-1.5 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] font-bold uppercase text-[#525252] mb-1">
                    {isMs ? 'Tarikh' : 'Date'}
                  </label>
                  <input
                    type="text"
                    value={fields.tarikh}
                    onChange={(e) => updateField('tarikh', e.target.value)}
                    placeholder={getTodayMalayDate()}
                    className="swiss-input w-full px-3 py-1.5 text-xs"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block font-mono-tech text-[11px] font-bold uppercase text-[#525252] mb-1">
                    {isMs ? 'Tajuk Projek / Alamat Tapak' : 'Project Title / Site Address'}
                  </label>
                  <input
                    type="text"
                    value={fields.namaProjek}
                    onChange={(e) => updateField('namaProjek', e.target.value)}
                    placeholder="Cth: CADANGAN TAMBAHAN DAN PINDAAN KE ATAS RUMAH TERES 2 TINGKAT DI NO. 12..."
                    className="swiss-input w-full px-3 py-1.5 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] font-bold uppercase text-[#525252] mb-1">
                    {isMs ? 'Nama Pemilik' : 'Owner Name'}
                  </label>
                  <input
                    type="text"
                    value={fields.namaPemilik}
                    onChange={(e) => updateField('namaPemilik', e.target.value)}
                    placeholder="Cth: AHMAD BIN ALI"
                    className="swiss-input w-full px-3 py-1.5 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] font-bold uppercase text-[#525252] mb-1">
                    {isMs ? 'Nama Perunding (PSP)' : 'Consultant Name (PSP)'}
                  </label>
                  <input
                    type="text"
                    value={fields.namaPerunding}
                    onChange={(e) => updateField('namaPerunding', e.target.value)}
                    placeholder="Cth: AR. SITI NURHALIZA"
                    className="swiss-input w-full px-3 py-1.5 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] font-bold uppercase text-[#525252] mb-1">
                    {isMs ? 'Nama Firma' : 'Firm Name'}
                  </label>
                  <input
                    type="text"
                    value={fields.namaFirma}
                    onChange={(e) => updateField('namaFirma', e.target.value)}
                    placeholder="Cth: STUDIO ARKITEK SDN BHD"
                    className="swiss-input w-full px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4D4D0] pt-3">
                <span className="font-mono-tech text-[11px] text-[#525252]">
                  {isMs
                    ? 'Tekan GENERATE untuk menjana semula surat mengikut butiran di atas.'
                    : 'Click GENERATE to update the letter with the details above.'}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSaveProfile(fields)}
                    className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] text-[#0E0E0E] transition-colors hover:bg-[#0E0E0E] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>SAVE</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleGenerate}
                    className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#0E0E0E] px-5 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#262626] cursor-pointer"
                  >
                    {generatedJustNow ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{generatedJustNow ? (isMs ? 'DIJANA' : 'GENERATED') : 'GENERATE'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bar Tindakan & Editor Surat */}
            <div className="border border-[#0E0E0E] bg-[#FFFFFF]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E0E0E] bg-[#0E0E0E] px-5 py-3 text-[#FFFFFF]">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.1em]">
                    {activeTemplate.kod}
                  </span>
                  <span className="text-xs text-[#D4D4D0] truncate max-w-[260px] sm:max-w-md">
                    {isMs ? activeTemplate.tajukMs : activeTemplate.tajukEn}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isCustomEdited && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 border border-[#525252] bg-transparent px-3 py-1.5 font-mono-tech text-[11px] font-bold uppercase text-[#FFFFFF] hover:border-[#FFFFFF] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isMs ? 'Set Semula' : 'Reset'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyLetter}
                    className="inline-flex items-center gap-1.5 border border-[#FFFFFF] bg-[#FFFFFF] px-3.5 py-1.5 font-mono-tech text-[11px] font-bold uppercase text-[#0E0E0E] hover:bg-[#F4F4F1] cursor-pointer"
                  >
                    {copiedJustNow ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copiedJustNow
                        ? isMs
                          ? 'Disalin'
                          : 'Copied'
                        : isMs
                          ? 'Salin Teks'
                          : 'Copy Text'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportPdf}
                    className="inline-flex items-center gap-1.5 border border-[#FFFFFF] bg-transparent px-3.5 py-1.5 font-mono-tech text-[11px] font-bold uppercase text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E0E0E] transition-colors cursor-pointer"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isMs ? 'Eksport PDF' : 'Export PDF'}</span>
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#525252]">
                  <span>
                    {isMs
                      ? 'Anda boleh sunting teks surat di bawah sebelum menyalin atau mengeksport ke PDF.'
                      : 'You can edit the letter text below directly before copying or exporting to PDF.'}
                  </span>
                  <span>{editedText.length} chars</span>
                </div>
                <textarea
                  value={editedText}
                  onChange={(e) => {
                    setIsCustomEdited(true);
                    setEditedText(e.target.value);
                  }}
                  rows={24}
                  aria-label={isMs ? 'Kandungan Surat Rasmi' : 'Official Letter Content'}
                  className="swiss-input w-full p-4 font-mono-tech text-xs sm:text-[13px] leading-relaxed resize-y"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Paparan Cetak A4 Sahaja untuk Eksport PDF */}
      <div className="hidden surat-print-sheet">{editedText}</div>
    </>
  );
}
