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

const TITTLE_ICON_SRC = '/src/assets/images/the_tittle_icon.png';

export function IntroductionView({
  language,
  onStartNow,
  onViewDirectory,
}: IntroductionViewProps) {
  const isMs = language === 'ms';

  const objectivePoints = [
    {
      num: '01',
      icon: ShieldCheck,
      title: 'Penyeragaman Tajuk Projek',
      text: 'Memastikan tajuk pelan arkitektural dijana mengikut format dan keperluan khusus Pihak Berkuasa Tempatan (PBT).',
    },
    {
      num: '02',
      icon: Clock,
      title: 'Automasi Proses Penyediaan',
      text: 'Mempercepatkan penyediaan tajuk projek melalui sistem penjanaan automatik yang mudah dan efisien.',
    },
    {
      num: '03',
      icon: SpellCheck,
      title: 'Ketepatan Dokumentasi',
      text: 'Meminimumkan risiko kesilapan dan memastikan maklumat projek disusun secara tepat, lengkap dan konsisten',
    },
  ];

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

            <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
              <div className="shrink-0 border border-[#0E0E0E] bg-[#F4F4F1] p-3 sm:p-4 w-fit">
                <img
                  src={TITTLE_ICON_SRC}
                  alt={isMs ? 'Ikon aplikasi TITTLE' : 'TITTLE app icon'}
                  className="h-20 w-20 sm:h-24 sm:w-24 object-contain"
                />
              </div>
              <div className="space-y-4">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#0E0E0E] leading-[1.06]">
                  {isMs ? 'Apa itu TITTLE?' : 'What is TITTLE?'}
                </h1>

                <p className="text-sm sm:text-base leading-relaxed text-[#525252]">
                  {isMs
                    ? 'TITTLE ialah aplikasi berasaskan web yang menjana tajuk projek secara automatik berdasarkan format yang ditetapkan oleh Pihak Berkuasa Tempatan (PBT) di Malaysia. Aplikasi ini direka khusus untuk memudahkan dan mempercepatkan proses penyediaan tajuk pelan arkitektural bagi tujuan penyerahan pelan bangunan.'
                    : 'TITTLE is a web application that automatically generates project titles according to the specific format of each Local Authority (PBT) in Malaysia. Designed by a technical architect with over 10 years of experience in the AEC industry, it is tailored for daily use by independent architects, draughtspersons, and consulting firms.'}
                </p>
              </div>
            </div>
          </div>

          {/* Infografik Pernyataan Masalah */}
          <div className="lg:col-span-5 bg-[#F4F4F1] p-6 sm:p-10 flex flex-col gap-6">
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252] pb-3 border-b border-[#D4D4D0]">
              FIG. 01 · PROBLEM STATEMENT
            </div>

            <div className="flex flex-col divide-y divide-[#D4D4D0] border-y border-[#D4D4D0]">
              {[
                {
                  num: '01',
                  icon: Layers,
                  title: 'Format PBT Tidak Seragam',
                  text: 'Perbezaan format dan keperluan tajuk projek antara PBT menyukarkan penyediaan dokumen yang tepat.',
                },
                {
                  num: '02',
                  icon: Clock,
                  title: 'Proses Manual Memakan Masa',
                  text: 'Penyediaan tajuk projek secara manual mengambil masa dan mengurangkan kecekapan kerja.',
                },
                {
                  num: '03',
                  icon: AlertTriangle,
                  title: 'Risiko Kesilapan Maklumat',
                  text: 'Kesilapan atau keciciran butiran projek boleh menyebabkan pembetulan berulang dan melambatkan proses penyerahan pelan',
                },
              ].map((item) => {
                const IconComp = item.icon;
                return (
                  <div key={item.num} className="flex items-start gap-4 py-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#0E0E0E] bg-[#FFFFFF] text-[#0E0E0E]">
                      <IconComp className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                        {item.num}
                      </div>
                      <h3 className="font-display text-sm font-extrabold leading-snug text-[#0E0E0E]">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#525252]">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 02 / OBJEKTIF UTAMA */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 pb-4 border-b border-[#0E0E0E]">
          <div className="lg:col-span-6 flex items-baseline gap-4">
            <span className="font-mono-tech text-sm sm:text-base font-bold text-[#0E0E0E]">02</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
              OBJEKTIF UTAMA
            </h2>
          </div>
          <p className="lg:col-span-6 text-sm text-[#525252]">
            {isMs
              ? 'TITTLE dibangunkan dengan tiga objektif utama untuk menyeragamkan, mempercepatkan dan memperbaiki penyediaan tajuk pelan arkitektural.'
              : 'TITTLE is built around three core objectives to standardize, accelerate and improve the preparation of architectural plan titles.'}
          </p>
        </div>

        {/* Infografik Objektif Utama */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#0E0E0E] bg-[#FFFFFF]">
          {objectivePoints.map((item) => {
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
                  03 / {isMs ? 'KATEGORI PERMOHONAN' : 'APPLICATION CATEGORIES'}
                </span>
              </div>
              <div className="font-display text-base font-extrabold text-[#0E0E0E]">
                {isMs ? '4 Kategori Permohonan' : '4 Application Categories'}
              </div>
              <p className="text-xs leading-relaxed text-[#525252]">
                {isMs
                  ? 'Cadangan Baru, Tambahan & Ubahsuai, Permit Sementara, & Bangunan Sementara.'
                  : 'New Proposal, Addition & Alteration, Temporary Permit, & Temporary Building.'}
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
              {isMs
                ? 'Menjadi platform penyediaan dokumen permohonan kelulusan bangunan berteknologi pintar yang terunggul di Malaysia, dengan matlamat menyeragamkan dan mempermudah proses dokumentasi bagi semua profesional dalam industri Seni Bina, Kejuruteraan dan Pembinaan (AEC)'
                : "To establish Malaysia's leading intelligent submission preparation platform that standardizes and simplifies building approval documentation for all Architecture, Engineering, and Construction professionals."}
            </blockquote>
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
