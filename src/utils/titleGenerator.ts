import {
  GeneratedTitleResult,
  SmartRuleNote,
  TitleFormData,
  ValidationResult,
  WorkType,
} from '../types/tittle';

/**
 * Membersihkan ruang berganda dan membuang ruang di awal/akhir teks
 */
function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

/**
 * Memformat nombor lot atau PT supaya tidak berlaku pertindihan perkataan "LOT LOT"
 */
function formatLotNumber(rawLot: string): string {
  const cleaned = cleanText(rawLot).toUpperCase();
  if (!cleaned) return '[NO. LOT]';

  if (/^(LOT|PT|PTD|P\.T\.|HS\(D\)|HSM)\b/.test(cleaned)) {
    return cleaned;
  }

  return `LOT ${cleaned}`;
}

/**
 * Memformat nombor rumah secara bersyarat
 */
function formatHouseNumber(rawHouse: string): string | null {
  const cleaned = cleanText(rawHouse).toUpperCase();
  if (!cleaned) return null;

  if (/^(NO\.?|NOMBOR)\b/.test(cleaned)) {
    return cleaned.replace(/^NO(?!\.)\b/, 'NO.');
  }

  return `NO. ${cleaned}`;
}

/**
 * Memformat nama jalan tanpa mengulang awalan JALAN / PERSIARAN / LORONG
 */
function formatStreetName(rawStreet: string): string {
  const cleaned = cleanText(rawStreet).toUpperCase();
  if (!cleaned) return 'JALAN [NAMA JALAN]';

  if (/^(JALAN|JLN\.?|PERSIARAN|LORONG|LRG\.?|LEBUH|LENGKOK|SUSUR|CHANGKAT)\b/.test(cleaned)) {
    return cleaned.replace(/^JLN\.?\s+/, 'JALAN ').replace(/^LRG\.?\s+/, 'LORONG ');
  }

  return `JALAN ${cleaned}`;
}

/**
 * Memformat nama taman / kawasan perumahan (tanpa memaksa awalan TAMAN jika nama seperti TTDI IMPIAN)
 */
function formatTamanName(rawTaman: string): string | null {
  const cleaned = cleanText(rawTaman).toUpperCase();
  return cleaned || null;
}

/**
 * Memformat seksyen atau mukim secara pintar
 */
function formatSection(rawSection: string): string | null {
  const cleaned = cleanText(rawSection).toUpperCase();
  if (!cleaned) return null;

  if (/^(SEKSYEN|SEK\.?|MUKIM|MK\.?|BANDAR|TAMAN|PRESINT|PJU|SS|USJ)\b/.test(cleaned)) {
    return cleaned.replace(/^SEK\.?\s+/, 'SEKSYEN ');
  }

  return `SEKSYEN ${cleaned}`;
}

/**
 * Memformat bilangan tingkat supaya tidak berulang perkataan TINGKAT
 */
function formatStorey(rawStorey: string): string | null {
  const cleaned = cleanText(rawStorey).toUpperCase();
  if (!cleaned) return null;

  if (/TINGKAT$/.test(cleaned)) {
    return cleaned;
  }

  return `${cleaned} TINGKAT`;
}

/**
 * Memformat bilangan tingkat sedia ada bagi templat PERMIT SEMENTARA.
 * Elak pertindihan seperti "2 TINGKAT TINGKAT SEDIADA".
 */
function formatStoreySediaAda(rawStorey: string): string | null {
  const cleaned = cleanText(rawStorey).toUpperCase();
  if (!cleaned) return null;
  if (/TINGKAT SEDIADA$/.test(cleaned)) return cleaned;

  const angka = cleaned.replace(/\bTINGKAT\b.*$/, '').trim();
  return `${angka || cleaned} TINGKAT SEDIADA`;
}

/**
 * Memformat jenis rumah untuk templat MBSA Tambahan dan Pindaan
 * Contoh: "Rumah Teres" -> "RUMAH TERES", "Banglo" -> "RUMAH BANGLO"
 */
function formatHouseTypeForAlteration(rawType: string): string {
  const cleaned = cleanText(rawType || '[JENIS RUMAH]').toUpperCase();
  if (cleaned === '[JENIS RUMAH]') return cleaned;

  if (/^(RUMAH|KEDAI|PEJABAT|KILANG|GUDANG|PANGSAPURI)\b/.test(cleaned)) {
    return cleaned;
  }

  return `RUMAH ${cleaned}`;
}

/**
 * Memecahkan tajuk panjang kepada baris anggaran untuk Title Block CAD
 */
function wrapForCadTitleBlock(text: string, maxWidth = 58): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    if (!currentLine) {
      currentLine = word;
    } else if (`${currentLine} ${word}`.length <= maxWidth) {
      currentLine = `${currentLine} ${word}`;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

/**
 * Mengesahkan medan wajib mengikut jenis kerja
 * Nota: TAMBAHAN DAN PINDAAN tidak memerlukan No. Lot, sebaliknya memerlukan No. Rumah
 */
export function validateTitleForm(data: TitleFormData): ValidationResult {
  const isAlteration = data.jenisKerja === WorkType.TAMBAHAN_UBAHSUAI;
  const isPermit = data.jenisKerja === WorkType.PERMIT_SEMENTARA;
  const isTemporaryBuilding = data.jenisKerja === WorkType.BANGUNAN_SEMENTARA;

  type RequiredField = {
    field: keyof TitleFormData;
    labelMs: string;
    labelEn: string;
  };

  const commonFields: RequiredField[] = [
    { field: 'jenisKerja', labelMs: 'Jenis Kerja', labelEn: 'Work Type' },
    { field: 'namaJalan', labelMs: 'Nama Jalan', labelEn: 'Street Name' },
    { field: 'poskod', labelMs: 'Poskod', labelEn: 'Postcode' },
    {
      field: 'namaPemilik',
      labelMs: 'Nama Pemilik / Penyewa Bangunan',
      labelEn: 'Owner / Tenant Name',
    },
  ];

  const requiredFields: RequiredField[] = isTemporaryBuilding
    ? [
        ...commonFields,
        {
          field: 'jenisBangunanSementara',
          labelMs: 'Jenis Bangunan Sementara',
          labelEn: 'Temporary Building Type',
        },
        {
          field: 'tujuanBangunanSementara',
          labelMs: 'Bagi Tujuan',
          labelEn: 'For The Purpose Of',
        },
        { field: 'noRumah', labelMs: 'No. Unit', labelEn: 'Unit No.' },
      ]
    : isPermit
      ? [
          ...commonFields,
          {
            field: 'jenisBinaanSementara',
            labelMs: 'Jenis Binaan Sementara',
            labelEn: 'Temporary Structure Type',
          },
          {
            field: 'jenisBangunan',
            labelMs: 'Jenis Bangunan Sedia Ada',
            labelEn: 'Existing Building Type',
          },
          { field: 'noRumah', labelMs: 'DI NO. (Bangunan Sedia Ada)', labelEn: 'DI NO. (Existing Building)' },
        ]
      : isAlteration
        ? [
            ...commonFields,
            {
              field: 'jenisBangunan',
              labelMs: 'Jenis Rumah / Bangunan',
              labelEn: 'House / Building Type',
            },
            { field: 'noRumah', labelMs: 'No. Unit', labelEn: 'Unit No.' },
          ]
        : [
            ...commonFields,
            { field: 'jenisBangunan', labelMs: 'Jenis Bangunan', labelEn: 'Building Type' },
            { field: 'noLot', labelMs: 'No. Lot / PT', labelEn: 'Lot / PT No.' },
          ];

  const missingFields = requiredFields.filter(({ field }) => !cleanText(String(data[field] || '')));

  return {
    isValid: missingFields.length === 0,
    missingFields,
  };
}

/**
 * Enjin utama penjana tajuk pelan mengikut format rasmi MBSA (Pelan Bangunan)
 */
export function generatePlanTitle(data: TitleFormData): GeneratedTitleResult {
  const validation = validateTitleForm(data);

  const jenisBangunanRaw = cleanText(data.jenisBangunan || '[JENIS BANGUNAN]').toUpperCase();
  const tingkatSegmen = formatStorey(data.bilanganTingkat);
  const lotSegmen = formatLotNumber(data.noLot);
  const rumahSegmen = formatHouseNumber(data.noRumah);
  const jalanSegmen = formatStreetName(data.namaJalan);
  const tamanSegmen = formatTamanName(data.namaTaman);
  const seksyenSegmen = formatSection(data.seksyen);
  const poskod = cleanText(data.poskod || '[POSKOD]').toUpperCase();
  const namaPemilik = cleanText(data.namaPemilik || '[NAMA PEMILIK / PENYEWA BANGUNAN]').toUpperCase();

  let tajukPenuh = '';
  let notaLogik: SmartRuleNote[] = [];

  if (data.jenisKerja === WorkType.BANGUNAN_SEMENTARA) {
    // Format rasmi MBSA: BANGUNAN SEMENTARA (bangunan sementara semasa pembinaan)
    const jenisSegmen = cleanText(
      data.jenisBangunanSementara || '[JENIS BANGUNAN SEMENTARA]',
    ).toUpperCase();
    const tujuanSegmen = cleanText(
      data.tujuanBangunanSementara || '[TUJUAN]',
    ).toUpperCase();
    const noRumahDisplay = rumahSegmen ? `DI ${rumahSegmen}` : 'DI NO. [NO. UNIT]';

    const segmenAlamat: string[] = [
      `CADANGAN MEMBINA BINAAN SEMENTARA ${jenisSegmen} BAGI TUJUAN ${tujuanSegmen}`,
      noRumahDisplay,
      jalanSegmen,
    ];

    if (seksyenSegmen) {
      segmenAlamat.push(seksyenSegmen);
    }

    segmenAlamat.push(`${poskod} SHAH ALAM`);
    segmenAlamat.push(`SELANGOR DARUL EHSAN UNTUK ${namaPemilik}`);

    tajukPenuh = segmenAlamat.join(', ').replace(/\s+/g, ' ').trim();

    notaLogik = [
      {
        labelMs: 'Format BANGUNAN SEMENTARA MBSA',
        labelEn: 'MBSA Temporary Building Format',
        applied: true,
        detailMs:
          'Bangunan sementara semasa pembinaan (papan dendeng, papan tanda, pondok pengawal, kabin). No. Lot dan Tingkat digugurkan.',
        detailEn:
          'Temporary building during construction (hoarding, signboard, guard post, cabin). Lot No. and storeys omitted.',
      },
      {
        labelMs: 'Tujuan Dinyatakan',
        labelEn: 'Purpose Included',
        applied: Boolean(cleanText(data.tujuanBangunanSementara)),
        detailMs: `Dinyatakan selepas frasa "BAGI TUJUAN" sebagai "${tujuanSegmen}".`,
        detailEn: `Rendered after "BAGI TUJUAN" as "${tujuanSegmen}".`,
      },
      {
        labelMs: 'Penukaran Huruf Besar',
        labelEn: 'Auto Uppercase',
        applied: true,
        detailMs: 'Semua aksara ditukar ke HURUF BESAR mengikut piawai title block.',
        detailEn: 'All characters automatically converted to UPPERCASE for CAD title block standards.',
      },
    ];
  } else if (data.jenisKerja === WorkType.PERMIT_SEMENTARA) {
    // Format rasmi MBSA: PERMIT SEMENTARA (binaan sementara KEPADA bangunan sedia ada)
    const strukturSegmen = cleanText(
      data.jenisBinaanSementara || '[JENIS BINAAN SEMENTARA]',
    ).toUpperCase();
    const bangunanSegmen = cleanText(data.jenisBangunan || '[JENIS BANGUNAN SEDIA ADA]').toUpperCase();
    const tingkatSediaAda = formatStoreySediaAda(data.bilanganTingkat);
    const noRumahDisplay = rumahSegmen ? `DI ${rumahSegmen}` : 'DI NO. [NO. RUMAH]';

    const segmenAlamat: string[] = [
      `CADANGAN MEMBINA BINAAN SEMENTARA ${strukturSegmen} KEPADA BANGUNAN ${bangunanSegmen}`,
    ];

    if (tingkatSediaAda) {
      segmenAlamat.push(tingkatSediaAda);
    }

    segmenAlamat.push(noRumahDisplay, jalanSegmen);

    if (seksyenSegmen) {
      segmenAlamat.push(seksyenSegmen);
    }

    segmenAlamat.push(`${poskod} SHAH ALAM`);
    segmenAlamat.push(`SELANGOR DARUL EHSAN UNTUK ${namaPemilik}`);

    tajukPenuh = segmenAlamat.join(', ').replace(/\s+/g, ' ').trim();

    notaLogik = [
      {
        labelMs: 'Format PERMIT SEMENTARA MBSA',
        labelEn: 'MBSA Provisional Permit Format',
        applied: true,
        detailMs:
          'Binaan sementara dicadangkan KEPADA bangunan sedia ada. No. Lot digugurkan; lokasi menggunakan DI NO., jalan dan seksyen.',
        detailEn:
          'Temporary structure proposed KEPADA an existing building. Lot No. omitted; location uses DI NO., street and section.',
      },
      {
        labelMs: 'Tingkat Sediada',
        labelEn: 'Existing Storeys',
        applied: Boolean(tingkatSediaAda),
        detailMs: tingkatSediaAda
          ? `Dinyatakan sebagai "${tingkatSediaAda}" tanpa pertindihan perkataan TINGKAT.`
          : 'Medan kosong — frasa Tingkat Sediada digugurkan automatik.',
        detailEn: tingkatSediaAda
          ? `Rendered as "${tingkatSediaAda}" without repeating the word TINGKAT.`
          : 'Empty field — the Existing Storeys phrase is omitted automatically.',
      },
      {
        labelMs: 'Penukaran Huruf Besar',
        labelEn: 'Auto Uppercase',
        applied: true,
        detailMs: 'Semua aksara ditukar ke HURUF BESAR mengikut piawai title block.',
        detailEn: 'All characters automatically converted to UPPERCASE for CAD title block standards.',
      },
    ];
  } else if (data.jenisKerja === WorkType.TAMBAHAN_UBAHSUAI) {
    // Templat rasmi MBSA: TAMBAHAN DAN PINDAAN (tanpa No. Lot)
    const jenisRumah = formatHouseTypeForAlteration(data.jenisBangunan);
    const frasaRumah = tingkatSegmen ? `${jenisRumah} ${tingkatSegmen}` : jenisRumah;
    const noRumahDisplay = rumahSegmen || 'NO. [NO. RUMAH]';

    const segmenAlamat: string[] = [
      `CADANGAN TAMBAHAN DAN PINDAAN KEPADA ${frasaRumah} SEDIA ADA DI ${noRumahDisplay}`,
      jalanSegmen,
    ];

    if (tamanSegmen) {
      segmenAlamat.push(tamanSegmen);
    }

    if (seksyenSegmen) {
      segmenAlamat.push(seksyenSegmen);
    }

    segmenAlamat.push(`${poskod} SHAH ALAM`);
    segmenAlamat.push(`SELANGOR DARUL EHSAN UNTUK ${namaPemilik}`);

    tajukPenuh = segmenAlamat.join(', ').replace(/\s+/g, ' ').trim();

    notaLogik = [
      {
        labelMs: 'Struktur Tambahan & Pindaan MBSA',
        labelEn: 'MBSA Tambahan & Pindaan Structure',
        applied: true,
        detailMs: 'No. Lot digugurkan — menggunakan nombor rumah (DI NO.), jalan, taman, dan seksyen.',
        detailEn: 'Lot No. omitted — formatted using house no. (DI NO.), street, taman/area, and section.',
      },
      {
        labelMs: 'Penukaran Huruf Besar',
        labelEn: 'Auto Uppercase',
        applied: true,
        detailMs: 'Semua aksara ditukar ke HURUF BESAR mengikut piawai title block.',
        detailEn: 'All characters automatically converted to UPPERCASE for CAD title block standards.',
      },
      {
        labelMs: 'Normalisasi Jalan & Taman',
        labelEn: 'Street & Taman Normalization',
        applied: true,
        detailMs: tamanSegmen
          ? `Diselaraskan sebagai "${jalanSegmen}, ${tamanSegmen}".`
          : `Diselaraskan sebagai "${jalanSegmen}" (Nama Taman tidak diisi).`,
        detailEn: tamanSegmen
          ? `Formatted as "${jalanSegmen}, ${tamanSegmen}".`
          : `Formatted as "${jalanSegmen}" (Taman/Area omitted).`,
      },
    ];
  } else {
    // Templat CADANGAN BARU & PINDAAN PELAN LULUS (menggunakan No. Lot)
    const frasaBangunan = tingkatSegmen ? `${jenisBangunanRaw} ${tingkatSegmen}` : jenisBangunanRaw;

    const frasaAwal =
      data.jenisKerja === WorkType.PINDAAN_PELAN
        ? `CADANGAN PINDAAN KEPADA PELAN ${frasaBangunan} YANG SEDIA ADA DI ATAS ${lotSegmen}`
        : `CADANGAN PEMBINAAN SEBUAH ${frasaBangunan} DI ATAS ${lotSegmen}`;

    const segmenAlamat: string[] = [frasaAwal];

    if (rumahSegmen) {
      segmenAlamat.push(rumahSegmen);
    }

    segmenAlamat.push(jalanSegmen);

    if (tamanSegmen) {
      segmenAlamat.push(tamanSegmen);
    }

    if (seksyenSegmen) {
      segmenAlamat.push(seksyenSegmen);
    }

    segmenAlamat.push(`${poskod} SHAH ALAM`);
    segmenAlamat.push(`SELANGOR DARUL EHSAN UNTUK ${namaPemilik}`);

    tajukPenuh = segmenAlamat.join(', ').replace(/\s+/g, ' ').trim();

    notaLogik = [
      {
        labelMs: 'Penukaran Huruf Besar',
        labelEn: 'Auto Uppercase',
        applied: true,
        detailMs: 'Semua aksara ditukar ke HURUF BESAR mengikut piawai title block.',
        detailEn: 'All characters automatically converted to UPPERCASE for CAD title block standards.',
      },
      {
        labelMs: 'Logik No. Rumah Bersyarat',
        labelEn: 'Conditional House No.',
        applied: !rumahSegmen,
        detailMs: rumahSegmen
          ? `No. rumah (${rumahSegmen}) disertakan selepas nombor lot.`
          : 'Medan kosong — frasa nombor rumah dan koma berganda digugurkan automatik.',
        detailEn: rumahSegmen
          ? `House number (${rumahSegmen}) included after lot number.`
          : 'Empty field — house number phrase and extra commas omitted automatically.',
      },
      {
        labelMs: 'Normalisasi Awalan Lot & Jalan',
        labelEn: 'Lot & Street Prefix Normalization',
        applied: true,
        detailMs: `Diselaraskan sebagai "${lotSegmen}" dan "${jalanSegmen}".`,
        detailEn: `Normalized cleanly as "${lotSegmen}" and "${jalanSegmen}".`,
      },
    ];
  }

  const barisCad = wrapForCadTitleBlock(tajukPenuh, 58);
  const jumlahPerkataan = tajukPenuh ? tajukPenuh.split(' ').length : 0;

  return {
    tajukPenuh,
    barisCad,
    jumlahAksara: tajukPenuh.length,
    jumlahPerkataan,
    validation,
    notaLogik,
  };
}
