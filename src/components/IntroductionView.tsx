import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  CopyCheck,
  Eye,
  FileEdit,
  FileText,
  HardHat,
  Landmark,
  Layers,
  ListOrdered,
  MapPin,
  PenTool,
  ShieldCheck,
  SpellCheck,
  Target,
  Type,
} from 'lucide-react';
import { Language } from '../types/tittle';

interface IntroductionViewProps {
  language: Language;
  onStartNow: () => void;
  onViewDirectory: () => void;
}

export function IntroductionView({
  language,
  onStartNow,
  onViewDirectory,
}: IntroductionViewProps) {
  const isMs = language === 'ms';

  const frictionPoints = isMs
    ? [
        {
          num: '01',
          icon: ListOrdered,
          title: 'Urutan Ayat Tidak Tepat',
          text: 'Susunan ayat tajuk tidak mengikut urutan yang ditetapkan oleh PBT.',
        },
        {
          num: '02',
          icon: SpellCheck,
          title: 'Ejaan Istilah Berbeza',
          text: 'Ejaan istilah teknikal yang berbeza (contoh: "Seksyen" berbanding "Sek.").',
        },
        {
          num: '03',
          icon: Type,
          title: 'Format Tanda Baca Tidak Konsisten',
          text: 'Tanda koma, huruf besar atau kecil, dan format alamat yang tidak konsisten.',
        },
        {
          num: '04',
          icon: Layers,
          title: 'Pertindihan Format PBT',
          text: 'Kekeliruan antara format PBT yang berbeza, terutamanya apabila mengendalikan projek di beberapa kawasan secara serentak.',
        },
      ]
    : [
        {
          num: '01',
          icon: ListOrdered,
          title: 'Incorrect Clause Sequence',
          text: 'Title sentence structure does not follow the exact order mandated by each local authority.',
        },
        {
          num: '02',
          icon: SpellCheck,
          title: 'Inconsistent Terminology',
          text: 'Varying technical term spellings (for example: "Seksyen" compared to "Sek.").',
        },
        {
          num: '03',
          icon: Type,
          title: 'Punctuation & Casing Drift',
          text: 'Commas, uppercase or lowercase styling, and address blocks formatted inconsistently.',
        },
        {
          num: '04',
          icon: Layers,
          title: 'Cross Authority Confusion',
          text: 'Mixing up differing PBT rules when managing active submissions across multiple districts simultaneously.',
        },
      ];

  const workflowSteps = isMs
    ? [
        {
          step: '01',
          icon: Landmark,
          title: 'Pilih PBT',
          desc: 'Klik butang PBT yang mengawal kawasan projek (contoh: MBSA, MBPJ, MBSJ).',
          meta: 'KOD PBT SELANGOR',
        },
        {
          step: '02',
          icon: FileEdit,
          title: 'Isi Butiran',
          desc: 'Masukkan maklumat projek seperti jenis kerja, no. lot, nama jalan, poskod, dan nama pemilik.',
          meta: 'BORANG DINAMIK',
        },
        {
          step: '03',
          icon: CopyCheck,
          title: 'Jana & Salin',
          desc: 'Sistem menyusun tajuk mengikut format rasmi PBT, sedia untuk ditampal terus ke title block AutoCAD, Revit, atau dokumen lain.',
          meta: 'TEKS PENUH / MTEXT',
        },
      ]
    : [
        {
          step: '01',
          icon: Landmark,
          title: 'Select PBT',
          desc: 'Click the Local Authority governing your project site (for example: MBSA, MBPJ, MBSJ).',
          meta: 'AUTHORITY CODE',
        },
        {
          step: '02',
          icon: FileEdit,
          title: 'Fill Details',
          desc: 'Enter project details including work type, lot number, street name, postcode, and owner name.',
          meta: 'DYNAMIC FORM',
        },
        {
          step: '03',
          icon: CopyCheck,
          title: 'Generate & Copy',
          desc: 'The system formats the title to official PBT specifications, ready to paste directly into AutoCAD, Revit title blocks, or submission documents.',
          meta: 'FULL TEXT / MTEXT',
        },
      ];

  const targetUsers = isMs
    ? [
        {
          num: '01',
          icon: Compass,
          role: 'Arkitek Bebas & Teknikal',
          desc: 'Yang menguruskan pelbagai projek di kawasan PBT berbeza secara serentak.',
        },
        {
          num: '02',
          icon: PenTool,
          role: 'Pelukis Pelan (Draftsman)',
          desc: 'Yang perlukan rujukan format pantas tanpa perlu merujuk manual setiap kali.',
        },
        {
          num: '03',
          icon: Building2,
          role: 'Firma Perunding Kecil & Sederhana',
          desc: 'Yang mahu menyeragamkan format output di antara staf.',
        },
        {
          num: '04',
          icon: HardHat,
          role: 'Kontraktor & Pemaju',
          desc: 'Yang perlu menyediakan dokumen awal untuk kelulusan PBT.',
        },
      ]
    : [
        {
          num: '01',
          icon: Compass,
          role: 'Independent & Technical Architects',
          desc: 'Managing multiple projects across different local authority jurisdictions at the same time.',
        },
        {
          num: '02',
          icon: PenTool,
          role: 'Draughtspersons',
          desc: 'Requiring an instant formatting reference without manually checking guidelines every time.',
        },
        {
          num: '03',
          icon: Building2,
          role: 'Small & Medium Consultancies',
          desc: 'Looking to standardize official title block output across all team members.',
        },
        {
          num: '04',
          icon: HardHat,
          role: 'Contractors & Developers',
          desc: 'Preparing compliant preliminary submission documents for local authority approval.',
        },
      ];

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12 space-y-12">
      {/* 01 / APA ITU TITTLE? */}
      <section className="border border-[#0E0E0E] bg-[#FFFFFF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-6 border-b lg:border-b-0 lg:border-r border-[#0E0E0E]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D4D4D0]">
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E0E0E]">
                01 / {isMs ? 'PENGENALAN' : 'INTRODUCTION'}
              </span>
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-[#525252]">
                {isMs ? 'DOKUMEN PROFIL SISTEM' : 'SYSTEM PROFILE'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#0E0E0E] leading-[1.06]">
              {isMs ? 'Apa itu TITTLE?' : 'What is TITTLE?'}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#525252]">
              {isMs
                ? 'TITTLE ialah aplikasi web yang menjana tajuk projek (project title) secara automatik mengikut format spesifik setiap Pihak Berkuasa Tempatan (PBT) di Malaysia. Aplikasi ini direka bentuk oleh seorang arkitek teknikal berpengalaman lebih 10 tahun dalam industri AEC, khusus untuk kegunaan harian arkitek bebas, pelukis pelan, dan firma perunding.'
                : 'TITTLE is a web application that automatically generates project titles according to the specific format of each Local Authority (PBT) in Malaysia. Designed by a technical architect with over 10 years of experience in the AEC industry, it is tailored for daily use by independent architects, draughtspersons, and consulting firms.'}
            </p>
          </div>

          {/* Infografik Ringkasan Identiti Sistem */}
          <div className="lg:col-span-5 bg-[#F4F4F1] p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252] pb-3 border-b border-[#D4D4D0]">
              {isMs ? 'FIG. 01 · SPESIFIKASI KEJURUTERAAN' : 'FIG. 01 · SYSTEM SPECIFICATIONS'}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="border border-[#0E0E0E] bg-[#FFFFFF] p-4 flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center border border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF] shrink-0">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono-tech text-xs font-extrabold text-[#0E0E0E]">
                    {isMs ? '10+ TAHUN PENGALAMAN AEC' : '10+ YEARS AEC EXPERIENCE'}
                  </div>
                  <div className="text-xs text-[#525252]">
                    {isMs ? 'Direka oleh arkitek teknikal' : 'Engineered by a technical architect'}
                  </div>
                </div>
              </div>

              <div className="border border-[#0E0E0E] bg-[#FFFFFF] p-4 flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center border border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E] shrink-0">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono-tech text-xs font-extrabold text-[#0E0E0E]">
                    {isMs ? 'KURANG 30 SAAT / TAJUK' : 'UNDER 30 SECONDS / TITLE'}
                  </div>
                  <div className="text-xs text-[#525252]">
                    {isMs ? 'Susunan huruf besar automatik' : 'Automated uppercase structuring'}
                  </div>
                </div>
              </div>

              <div className="border border-[#0E0E0E] bg-[#FFFFFF] p-4 flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center border border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E] shrink-0">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono-tech text-xs font-extrabold text-[#0E0E0E]">
                    {isMs ? 'PEMATUHAN TITLE BLOCK CAD' : 'CAD TITLE BLOCK COMPLIANT'}
                  </div>
                  <div className="text-xs text-[#525252]">
                    {isMs ? 'Sedia untuk AutoCAD & Revit' : 'Ready for AutoCAD & Revit'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / MENGAPA TITTLE WUJUD? */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 pb-4 border-b border-[#0E0E0E]">
          <div className="lg:col-span-6 flex items-baseline gap-4">
            <span className="font-mono-tech text-sm sm:text-base font-bold text-[#0E0E0E]">02</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
              {isMs ? 'Mengapa TITTLE Wujud?' : 'Why Does TITTLE Exist?'}
            </h2>
          </div>
          <p className="lg:col-span-6 text-sm text-[#525252]">
            {isMs
              ? 'Dalam urusan harian penghantaran pelan kepada PBT, format tajuk pelan sering menjadi punca kelewatan yang tidak perlu. Pelan yang sepatutnya lulus dengan lancar terpaksa dipulangkan untuk pembetulan (correction) semata kerana:'
              : 'In daily plan submissions to local authorities, title formatting frequently causes avoidable delays. Plans that should pass smoothly are returned for correction solely because:'}
          </p>
        </div>

        {/* Infografik 4 Punca Pembetulan & Impak */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#0E0E0E] bg-[#FFFFFF]">
          {frictionPoints.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.num}
                className="border-r border-b border-[#0E0E0E] p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E]">
                    <IconComp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs font-bold text-[#737373]">
                    {item.num}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-extrabold text-[#0E0E0E]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#525252]">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Infografik Perbandingan Aliran Manual vs TITTLE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#0E0E0E] bg-[#FFFFFF]">
          <div className="lg:col-span-6 p-6 bg-[#F4F4F1] border-b lg:border-b-0 lg:border-r border-[#0E0E0E] space-y-3">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#B91C1C]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>{isMs ? 'TANPA PENYERAGAMAN' : 'WITHOUT STANDARDIZATION'}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#0E0E0E]">
              {isMs
                ? 'Kesilapan kecil ini bukan sahaja membuang masa, malah ia menjejaskan kredibiliti profesional dan boleh menyebabkan klien kehilangan keyakinan.'
                : 'These small errors not only waste valuable time, they undermine professional credibility and can erode client confidence.'}
            </p>
          </div>

          <div className="lg:col-span-6 p-6 bg-[#0E0E0E] text-[#FFFFFF] space-y-3">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#FFFFFF]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{isMs ? 'PENYELESAIAN TITTLE' : 'THE TITTLE SOLUTION'}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#D4D4D0]">
              {isMs
                ? 'TITTLE wujud untuk menghapuskan masalah ini sepenuhnya dengan semakan logik automatik sebelum pelan diserahkan.'
                : 'TITTLE exists to eliminate this friction completely with automated rule validation prior to submission.'}
            </p>
          </div>
        </div>
      </section>

      {/* 03 / BAGAIMANA TITTLE BERFUNGSI? (INFOGRAFIK 3 LANGKAH) */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 pb-4 border-b border-[#0E0E0E]">
          <div className="lg:col-span-7 flex items-baseline gap-4">
            <span className="font-mono-tech text-sm sm:text-base font-bold text-[#0E0E0E]">03</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
              {isMs ? 'Bagaimana TITTLE Berfungsi?' : 'How Does TITTLE Work?'}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#525252]">
            {isMs
              ? 'PROSES RINGKAS & PANTAS : KURANG 30 SAAT'
              : 'SIMPLE & FAST : UNDER 30 SECONDS'}
          </div>
        </div>

        <p className="text-sm text-[#525252]">
          {isMs
            ? 'Prosesnya ringkas dan pantas, iaitu kurang daripada 30 saat untuk satu tajuk:'
            : 'The workflow is direct and fast, taking under 30 seconds for one official title:'}
        </p>

        {/* Rajah Aliran 3 Langkah Monokrom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#0E0E0E] bg-[#FFFFFF] divide-y lg:divide-y-0 lg:divide-x divide-[#0E0E0E]">
          {workflowSteps.map((step, index) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.step}
                className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 relative"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF]">
                      <IconComp className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-xl font-extrabold text-[#0E0E0E]">
                      {step.step}
                    </span>
                  </div>

                  {index < workflowSteps.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block h-5 w-5 text-[#525252]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-extrabold text-[#0E0E0E]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#525252]">{step.desc}</p>
                </div>

                <div className="pt-3 border-t border-[#D4D4D0] font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                  {step.meta}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 04 / SKOP SEMASA & PELAN PENGEMBANGAN */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 pb-4 border-b border-[#0E0E0E]">
          <div className="lg:col-span-7 flex items-baseline gap-4">
            <span className="font-mono-tech text-sm sm:text-base font-bold text-[#0E0E0E]">04</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
              {isMs ? 'Skop Semasa' : 'Current Scope'}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right font-mono-tech text-xs text-[#525252]">
            {isMs ? 'FASA PERMULAAN & HALA TUJU' : 'INITIAL PHASE & ROADMAP'}
          </div>
        </div>

        <p className="text-sm text-[#525252]">
          {isMs
            ? 'Untuk fasa permulaan, TITTLE memfokuskan kepada:'
            : 'For its initial release phase, TITTLE focuses on:'}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 3 Matriks Skop Aktif */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#0E0E0E] bg-[#FFFFFF]">
            <div className="border-r border-b border-[#0E0E0E] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <MapPin className="h-5 w-5 text-[#0E0E0E]" aria-hidden="true" />
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                  01 / {isMs ? 'KAWASAN' : 'REGION'}
                </span>
              </div>
              <div className="font-display text-base font-extrabold text-[#0E0E0E]">
                {isMs ? '12 PBT di Selangor' : '12 Selangor PBTs'}
              </div>
              <p className="font-mono-tech text-[11px] leading-relaxed text-[#525252]">
                MBSA, MBPJ, MBSJ, MPKj, MBDK, MPSepang, MPAJ, MPS, MPHS, MPKL, MPKS, MPSB
              </p>
            </div>

            <div className="border-r border-b border-[#0E0E0E] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <Building2 className="h-5 w-5 text-[#0E0E0E]" aria-hidden="true" />
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                  02 / {isMs ? 'KATEGORI' : 'CATEGORY'}
                </span>
              </div>
              <div className="font-display text-base font-extrabold text-[#0E0E0E]">
                {isMs ? 'Pelan Bangunan Sahaja' : 'Building Plan Only'}
              </div>
              <p className="text-xs leading-relaxed text-[#525252]">
                {isMs
                  ? 'Diselaraskan mengikut keperluan Jabatan Kawalan Bangunan.'
                  : 'Aligned with Building Control Department standards.'}
              </p>
            </div>

            <div className="border-r border-b border-[#0E0E0E] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <FileText className="h-5 w-5 text-[#0E0E0E]" aria-hidden="true" />
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                  03 / {isMs ? 'JENIS KERJA' : 'WORK TYPES'}
                </span>
              </div>
              <div className="font-display text-base font-extrabold text-[#0E0E0E]">
                {isMs ? '3 Kategori Kerja' : '3 Work Categories'}
              </div>
              <p className="text-xs leading-relaxed text-[#525252]">
                {isMs
                  ? 'Cadangan Baru, Tambahan & Ubahsuai, dan Pindaan Pelan.'
                  : 'Cadangan Baru, Tambahan & Ubahsuai, and Pindaan Pelan.'}
              </p>
            </div>
          </div>

          {/* Kad Hala Tuju Fasa Seterusnya */}
          <div className="lg:col-span-4 border border-[#0E0E0E] bg-[#F4F4F1] p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
                {isMs ? 'PELAN PENGEMBANGAN BERPERINGKAT' : 'PHASED EXPANSION ROADMAP'}
              </div>
              <p className="text-xs leading-relaxed text-[#525252]">
                {isMs
                  ? 'Pengembangan ke PBT luar Selangor (DBKL, MBPP, MBIP, dan lain lain) serta kategori pelan lain (Pelan Tapak, Pembetungan, Landskap) akan dilaksanakan secara berperingkat.'
                  : 'Expansion to local authorities outside Selangor (DBKL, MBPP, MBIP, and others) as well as additional plan categories (Site Plan, Sewerage, Landscape) will be rolled out in phases.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onViewDirectory}
              className="inline-flex items-center justify-between border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <span>{isMs ? 'Semak Direktori 12 PBT' : 'View 12 PBT Directory'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 05 / SIAPA YANG PATUT GUNA TITTLE? */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 pb-4 border-b border-[#0E0E0E]">
          <div className="lg:col-span-7 flex items-baseline gap-4">
            <span className="font-mono-tech text-sm sm:text-base font-bold text-[#0E0E0E]">05</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
              {isMs ? 'Siapa Yang Patut Guna TITTLE?' : 'Who Should Use TITTLE?'}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right font-mono-tech text-xs text-[#525252]">
            {isMs ? '4 PROFIL PENGGUNA INDUSTRI AEC' : '4 AEC INDUSTRY USER PROFILES'}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#0E0E0E] bg-[#FFFFFF]">
          {targetUsers.map((user) => {
            const IconComp = user.icon;
            return (
              <div
                key={user.num}
                className="border-r border-b border-[#0E0E0E] p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF]">
                    <IconComp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs font-bold text-[#737373]">
                    {user.num}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-extrabold text-[#0E0E0E]">
                    {user.role}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#525252]">{user.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 06 / VISI */}
      <section className="border border-[#0E0E0E] bg-[#F4F4F1] p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center border border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF] shrink-0">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252]">
                06 / {isMs ? 'VISI' : 'VISION'}
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
                Vision
              </h2>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3 border-t lg:border-t-0 lg:border-l border-[#0E0E0E] pt-5 lg:pt-0 lg:pl-8">
            <blockquote className="font-display text-lg sm:text-xl lg:text-2xl font-bold leading-snug tracking-[-0.02em] text-[#0E0E0E]">
              To establish Malaysia&apos;s leading intelligent submission preparation platform that
              standardizes and simplifies building approval documentation for all Architecture,
              Engineering, and Construction professionals.
            </blockquote>
            {isMs && (
              <p className="text-xs sm:text-sm leading-relaxed text-[#525252]">
                Mewujudkan platform penyediaan dokumen penyerahan pintar terkemuka di Malaysia yang
                menyeragamkan serta memudahkan dokumentasi kelulusan bangunan untuk semua
                profesional Seni Bina, Kejuruteraan, dan Pembinaan.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 07 / PROJECT MISSION */}
      <section className="border border-[#0E0E0E] bg-[#0E0E0E] text-[#FFFFFF] p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center border border-[#FFFFFF] bg-[#FFFFFF] text-[#0E0E0E] shrink-0">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  07 / {isMs ? 'MISI PROJEK' : 'MISSION'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#FFFFFF]">
                  Project Mission
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartNow}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-[#FFFFFF] bg-[#FFFFFF] px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] text-[#0E0E0E] hover:bg-[#F4F4F1] transition-colors cursor-pointer"
            >
              <span>{isMs ? 'Pilih PBT & Mula Jana' : 'Select PBT & Start'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-8 space-y-4 border-t lg:border-t-0 lg:border-l border-[#333333] pt-6 lg:pt-0 lg:pl-8 text-sm sm:text-base leading-relaxed text-[#D4D4D0]">
            <p>
              The mission of TITTLE is to simplify and standardize submission preparation processes
              within the Malaysian AEC industry through digital innovation and automation.
            </p>
            <p>
              The platform aims to reduce administrative workload while enhancing submission quality
              and compliance.
            </p>
            <p>
              TITTLE seeks to create a connected ecosystem where consultants, developers,
              contractors, and authorities operate through a unified framework that promotes
              efficiency, transparency, and collaboration.
            </p>
            <p>
              The platform also aims to support the national digital transformation agenda by
              encouraging greater adoption of intelligent construction technologies.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
