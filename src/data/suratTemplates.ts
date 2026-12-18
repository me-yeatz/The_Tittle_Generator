import { SuratRasmiTemplate } from '../types/tittle';

export const SURAT_RASMI_TEMPLATES: SuratRasmiTemplate[] = [
  {
    id: 'surat-iringan-pelan-bangunan',
    kod: 'SR-01',
    kategori: 'permohonan',
    kategoriMs: 'Permohonan Pelan',
    kategoriEn: 'Plan Submission',
    tajukMs: 'Surat Iringan Permohonan Pelan Bangunan',
    tajukEn: 'Building Plan Submission Cover Letter',
    ringkasanMs:
      'Surat iringan rasmi bagi mengemukakan permohonan kelulusan Pelan Bangunan baharu atau tambahan dan pindaan kepada Jabatan Kawalan Bangunan PBT.',
    ringkasanEn:
      'Official cover letter for submitting new building plan or addition & alteration approvals to the PBT Building Control Department.',
    perkara:
      'PERMOHONAN KELULUSAN PELAN BANGUNAN BAGI {{NAMA_PROJEK}}',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Tarikh    : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

PERMOHONAN KELULUSAN PELAN BANGUNAN BAGI {{NAMA_PROJEK}}

Dengan segala hormatnya perkara di atas adalah dirujuk.

2. Sukacita dimaklumkan bahawa pihak kami selaku Orang Yang Mengemukakan (PSP) bagi pihak pemilik, {{NAMA_PEMILIK}}, dengan ini mengemukakan permohonan kelulusan Pelan Bangunan melalui sistem OSC 3.0 Plus untuk pertimbangan dan kelulusan pihak Tuan/Puan.

3. Bersama-sama ini disertakan dokumen-dokumen sokongan seperti berikut untuk rujukan dan semakan pihak Tuan/Puan:
   a) Borang A (Jadual Kedua UBBL 1984) yang telah lengkap diisi dan ditandatangani;
   b) Satu (1) set lukisan Pelan Bangunan lengkap dalam format digital (PDF/DWG);
   c) Salinan Hakmilik Tanah / Perjanjian Jual Beli yang terkini;
   d) Salinan resit bayaran fi proses pelan dan cukai taksiran terkini;
   e) Dokumen sokongan teknikal berkaitan (jika berkenaan).

4. Pihak kami amat berbesar hati sekiranya permohonan ini dapat dipertimbangkan dan diluluskan dengan sewajarnya. Sebarang pertanyaan lanjut boleh diajukan terus kepada pihak kami.

Sekian, terima kasih.

Yang benar,


......................................................
({{NAMA_PERUNDING}})
Orang Yang Mengemukakan (PSP)
{{NAMA_FIRMA}}
No. Pendaftaran LAM / BEM : [No. Pendaftaran]
No. Telefon : [No. Telefon]`,
  },
  {
    id: 'surat-wakil-perunding',
    kod: 'SR-02',
    kategori: 'permohonan',
    kategoriMs: 'Permohonan Pelan',
    kategoriEn: 'Plan Submission',
    tajukMs: 'Surat Wakil Perunding',
    tajukEn: 'Consultant Representative Authorization Letter',
    ringkasanMs:
      'Surat perwakilan kuasa (surat wakil) bagi melantik wakil firma atau syarikat untuk berurusan di Jabatan Bangunan PBT.',
    ringkasanEn:
      'Official authorization letter appointing a firm or company representative to handle submissions and collections at the PBT Building Department.',
    perkara:
      'SURAT PERWAKILAN KUASA (SURAT WAKIL) BAGI URUSAN [NYATAKAN URUSAN, CTH: PERMOHONAN PELAN BANGUNAN / PENGUBAHSUAIAN / SEMAKAN / PENGAMBILAN DOKUMEN]',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Tarikh       : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

PERKARA: SURAT PERWAKILAN KUASA (SURAT WAKIL) BAGI URUSAN [NYATAKAN URUSAN, CTH: PERMOHONAN PELAN BANGUNAN / PENGUBAHSUAIAN / SEMAKAN / PENGAMBILAN DOKUMEN]

Dengan segala hormatnya perkara di atas adalah dirujuk.

Saya yang bertandatangan di bawah, {{NAMA_PERUNDING}}, No. Kad Pengenalan [No. KP], selaku [Jawatan / Peranan, cth: Arkitek Prinsipal / Pengarah Syarikat] bagi pihak {{NAMA_FIRMA}}, dengan ini melantik dan memberi kuasa penuh kepada wakil kami seperti butiran berikut untuk berurusan dengan pihak Jabatan Bangunan, {{PBT_NAMA}}:

Nama Penuh Wakil: [Nama Penuh Wakil]

No. Kad Pengenalan: [No. KP Wakil]

Jawatan: [Jawatan Wakil, cth: Penolong Arkitek / Pegawai Projek / Runner]

No. Telefon: [No. Telefon Wakil]

Perwakilan kuasa ini adalah bagi tujuan menguruskan perkara berikut berkaitan projek di [Alamat / Lot & Seksyen Projek]:

Tajuk Projek / Permohonan: {{NAMA_PROJEK}}

No. Rujukan Fail / OSC MBSA (jika ada): [No. Rujukan Fail]

Skop Urusan Wakil: [Pilih / ubah suai: menghantar dokumen / membuat semakan teknikal / mengambil pelan yang telah diluluskan / mengambil surat maklum balas / membuat pembayaran fi]

Surat lantikan ini sah digunakan sehingga [Tarikh Tamat Tempoh, cth: 31 Disember 2026 / urusan di atas selesai], kecuali dibatalkan secara bertulis oleh pihak kami.

Segala kerjasama dan perhatian yang diberikan oleh pihak tuan/puan dalam urusan ini amatlah dihargai dan didahului dengan ucapan terima kasih.

Sekian, terima kasih.

Yang benar,

(Tandatangan & Cop Rasmi Firma / Syarikat)

{{NAMA_PERUNDING}}
[Jawatan]
[No. Pendaftaran Profesional – jika berkaitan, cth: No. LAM / BEM]
{{NAMA_FIRMA}}
[No. Telefon Pemberi Kuasa]`,
  },
  {
    id: 'surat-pindaan-pelan-lulus',
    kod: 'SR-03',
    kategori: 'pindaan',
    kategoriMs: 'Pindaan & Lanjutan',
    kategoriEn: 'Amendment & Extension',
    tajukMs: 'Surat Permohonan Pindaan Kepada Pelan Lulus',
    tajukEn: 'Application for Amendment to Approved Plan',
    ringkasanMs:
      'Surat rasmi bagi memohon kelulusan pindaan reka bentuk atau susun atur terhadap Pelan Bangunan yang telah diluluskan sebelum ini.',
    ringkasanEn:
      'Official letter applying for design or layout amendments to a previously approved Building Plan.',
    perkara:
      'PERMOHONAN PINDAAN KEPADA PELAN LULUS BAGI {{NAMA_PROJEK}}',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Ruj. Tuan : [No. Rujukan Pelan Lulus PBT]
Tarikh    : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

PERMOHONAN PINDAAN KEPADA PELAN LULUS BAGI {{NAMA_PROJEK}}

Dengan segala hormatnya perkara di atas dan surat kelulusan terdahulu pihak Tuan/Puan bertarikh [Tarikh Kelulusan Asal] adalah dirujuk.

2. Adalah dimaklumkan bahawa pihak pemilik, {{NAMA_PEMILIK}}, bercadang untuk membuat beberapa pindaan kecil terhadap pelan bangunan yang telah diluluskan sebelum ini atas sebab-sebab penyelarasan tapak dan keperluan operasi.

3. Ringkasan pindaan yang dikemukakan adalah seperti berikut:
   a) [Nyatakan pindaan pertama, cth: Perubahan susun atur dalaman di tingkat bawah];
   b) [Nyatakan pindaan kedua, cth: Pelarasan kedudukan bukaan tingkap/pintu di bahagian sisi];
   c) [Nyatakan bahawa keluasan lantai / anjakan bangunan masih mematuhi syarat UBBL].

4. Bersama-sama ini dikemukakan lukisan pelan pindaan dengan penandaan warna mengikut garis panduan pihak PBT serta salinan pelan lulus terdahulu untuk semakan lanjut.

Kerjasama dan kelulusan daripada pihak Tuan/Puan amatlah dihargai.

Sekian, terima kasih.

Yang benar,


......................................................
({{NAMA_PERUNDING}})
Orang Yang Mengemukakan (PSP)
{{NAMA_FIRMA}}`,
  },
  {
    id: 'surat-lanjutan-tempoh-kelulusan',
    kod: 'SR-04',
    kategori: 'pindaan',
    kategoriMs: 'Pindaan & Lanjutan',
    kategoriEn: 'Amendment & Extension',
    tajukMs: 'Surat Permohonan Lanjutan Tempoh Kelulusan Pelan',
    tajukEn: 'Application for Extension of Plan Approval Validity',
    ringkasanMs:
      'Surat memohon pelanjutan tempoh sah kelulusan Pelan Bangunan sebelum tarikh tamat tempoh kelulusan asal.',
    ringkasanEn:
      'Letter requesting an extension of validity for an approved Building Plan prior to its expiry date.',
    perkara:
      'PERMOHONAN LANJUTAN TEMPOH KELULUSAN PELAN BANGUNAN BAGI {{NAMA_PROJEK}}',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Ruj. Tuan : [No. Rujukan Kelulusan PBT]
Tarikh    : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

PERMOHONAN LANJUTAN TEMPOH KELULUSAN PELAN BANGUNAN BAGI {{NAMA_PROJEK}}

Dengan segala hormatnya perkara di atas adalah dirujuk.

2. Merujuk kepada kelulusan Pelan Bangunan pihak Tuan/Puan bernombor rujukan [No. Rujukan Kelulusan PBT] bertarikh [Tarikh Kelulusan], tempoh sah kelulusan tersebut akan tamat pada [Tarikh Tamat Tempoh].

3. Pihak pemilik, {{NAMA_PEMILIK}}, dengan ini memohon jasa baik pihak Tuan/Puan untuk melanjutkan tempoh kelulusan pelan tersebut selama dua belas (12) bulan lagi kerana kerja-kerja pembinaan di tapak belum dapat dimulakan / masih dalam peringkat penyediaan tender dan pembiayaan.

4. Pihak kami mengesahkan bahawa tiada sebarang perubahan dibuat terhadap reka bentuk pelan yang telah diluluskan sebelum ini. Bersama-sama ini dilampirkan salinan surat kelulusan terdahulu dan bukti bayaran fi lanjutan tempoh (jika berkenaan).

Segala pertimbangan dan kelulusan daripada pihak Tuan/Puan didahului dengan ucapan terima kasih.

Sekian, terima kasih.

Yang benar,


......................................................
({{NAMA_PERUNDING}})
{{NAMA_FIRMA}}`,
  },
  {
    id: 'surat-permit-sementara',
    kod: 'SR-05',
    kategori: 'permit',
    kategoriMs: 'Permit & Sementara',
    kategoriEn: 'Permit & Temporary',
    tajukMs: 'Surat Permohonan Permit Sementara / Struktur Sementara',
    tajukEn: 'Application for Temporary Permit / Structure',
    ringkasanMs:
      'Surat permohonan permit sementara bagi struktur binaan sementara seperti papan dendeng (hoarding), kabin tapak, atau dinding sesekat.',
    ringkasanEn:
      'Application letter for a temporary permit covering hoarding, site cabins, partitions, or temporary structures.',
    perkara:
      'PERMOHONAN PERMIT SEMENTARA BAGI {{NAMA_PROJEK}}',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Tarikh    : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

PERMOHONAN PERMIT SEMENTARA BAGI {{NAMA_PROJEK}}

Dengan segala hormatnya perkara di atas adalah dirujuk.

2. Bagi pihak pemilik/pemohon, {{NAMA_PEMILIK}}, pihak kami memohon pertimbangan dan kelulusan pihak Tuan/Puan untuk mendapatkan Permit Sementara bagi pembinaan/pemasangan struktur sementara seperti butiran berikut:
   a) Jenis Struktur : [Cth: Papan Dendeng (Hoarding) / Kabin Tapak / Struktur Sementara]
   b) Tempoh Dipohon : [Cth: 6 Bulan / 12 Bulan mulai Tarikh Mula]
   c) Tujuan         : [Cth: Keselamatan tapak bina / Pejabat tapak sementara]

3. Pihak kami memberi jaminan bahawa struktur sementara tersebut akan dibina mengikut spesifikasi keselamatan yang ditetapkan serta akan dibuka dan dibersihkan semula setelah tamat tempoh permit atau kerja siap dilaksanakan.

4. Bersama-sama ini disertakan pelan lokasi, lukisan butiran struktur sementara, serta salinan dokumen pemilikan/kelulusan berkaitan.

Sekian, terima kasih.

Yang benar,


......................................................
({{NAMA_PERUNDING}})
{{NAMA_FIRMA}}`,
  },
  {
    id: 'surat-permohonan-ccc',
    kod: 'SR-06',
    kategori: 'ccc',
    kategoriMs: 'CCC & Pengesahan',
    kategoriEn: 'CCC & Certification',
    tajukMs: 'Surat Makluman & Pengemukaan Borang F / CCC',
    tajukEn: 'Notification & Submission of Form F / CCC',
    ringkasanMs:
      'Surat iringan bagi pengemukaan Perakuan Siap dan Pematuhan (CCC - Borang F) bersama salinan Borang G1–G21 kepada PBT.',
    ringkasanEn:
      'Cover letter for submitting Certificate of Completion and Compliance (Form F) with Forms G1–G21 to the PBT.',
    perkara:
      'PENGEMUKAAN PERAKUAN SIAP DAN PEMATUHAN (BORANG F) BAGI {{NAMA_PROJEK}}',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Ruj. Tuan : [No. Rujukan Pelan Lulus PBT]
Tarikh    : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

PENGEMUKAAN PERAKUAN SIAP DAN PEMATUHAN (BORANG F) BAGI {{NAMA_PROJEK}}

Dengan segala hormatnya perkara di atas adalah dirujuk.

2. Sukacita dimaklumkan bahawa kerja-kerja pembinaan bagi projek di atas untuk pemilik, {{NAMA_PEMILIK}}, telah siap sepenuhnya mengikut pelan yang telah diluluskan oleh pihak Tuan/Puan serta mematuhi peruntukan Undang-Undang Kecil Bangunan Seragam 1984 (UBBL 1984).

3. Sehubungan itu, bersama-sama ini dikemukakan salinan dokumen berikut untuk rekod dan makluman pihak Tuan/Puan dalam tempoh empat belas (14) hari dari tarikh pengeluaran CCC:
   a) Borang F (Perakuan Siap dan Pematuhan) yang telah ditandatangani oleh PSP;
   b) Borang G1 hingga G21 yang telah diperakui oleh pihak-pihak profesional dan agensi teknikal berkaitan;
   c) Surat pelepasan daripada agensi luaran berkaitan (Bomba, IWK, JKR, TNB, Air Selangor, dll);
   d) Gambar tapak siap dan pelan siap bina (As-Built Drawing), jika berkaitan.

4. Kerjasama pihak Tuan/Puan dalam menerima rekod pengemukaan ini amatlah dihargai.

Sekian, terima kasih.

Yang benar,


......................................................
({{NAMA_PERUNDING}})
Orang Yang Mengemukakan Utama (PSP)
{{NAMA_FIRMA}}`,
  },
  {
    id: 'surat-rayuan-kompaun',
    kod: 'SR-07',
    kategori: 'pentadbiran',
    kategoriMs: 'Rayuan & Pentadbiran',
    kategoriEn: 'Appeal & Admin',
    tajukMs: 'Surat Rayuan Pengurangan Denda / Kompaun PBT',
    tajukEn: 'Appeal Letter for PBT Penalty / Compound Reduction',
    ringkasanMs:
      'Surat rasmi untuk merayu pengurangan atau pengecualian bayaran denda/kompaun berkaitan kelewatan atau pembinaan tanpa kelulusan awal.',
    ringkasanEn:
      'Official letter appealing for reduction or waiver of PBT compound/penalty fees.',
    perkara:
      'RAYUAN PENGURANGAN BAYARAN DENDA / KOMPAUN BAGI {{NAMA_PROJEK}}',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Ruj. Tuan : [No. Notis / Kompaun PBT]
Tarikh    : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

RAYUAN PENGURANGAN BAYARAN DENDA / KOMPAUN BAGI {{NAMA_PROJEK}}

Dengan segala hormatnya perkara di atas dan Notis/Kompaun bernombor rujukan [No. Notis / Kompaun] bertarikh [Tarikh Notis] adalah dirujuk.

2. Bagi pihak pemilik premis, {{NAMA_PEMILIK}}, kami dengan rendah hati memohon jasa baik pihak Tuan/Puan untuk mempertimbangkan rayuan pengurangan bayaran denda/kompaun sebanyak RM [Jumlah Asal] yang dikenakan ke atas projek tersebut.

3. Rayuan ini dikemukakan atas pertimbangan berikut:
   a) Pihak pemilik telah mengambil tindakan segera melantik perunding bertauliah untuk mengemukakan pelan pemutihan/kelulusan kepada pihak PBT;
   b) Kesalahan yang berlaku adalah bukan disengajakan dan berpunca daripada kekhilafan pemahaman prosedur awal;
   c) Pihak pemilik berkomitmen penuh untuk mematuhi segala syarat teknikal yang ditetapkan oleh pihak PBT.

4. Kami amat berharap permohonan rayuan ini mendapat pertimbangan yang sewajarnya daripada pihak Tuan/Puan.

Sekian, terima kasih.

Yang benar,


......................................................
({{NAMA_PERUNDING}})
b/p {{NAMA_PEMILIK}}
{{NAMA_FIRMA}}`,
  },
  {
    id: 'surat-pertukaran-psp',
    kod: 'SR-08',
    kategori: 'pentadbiran',
    kategoriMs: 'Rayuan & Pentadbiran',
    kategoriEn: 'Appeal & Admin',
    tajukMs: 'Surat Pemakluman Pelantikan / Pertukaran Perunding (PSP)',
    tajukEn: 'Notice of Appointment / Change of Principal Submitting Person',
    ringkasanMs:
      'Surat rasmi kepada PBT memaklumkan pelantikan baharu atau pertukaran Orang Yang Mengemukakan (PSP) bagi sesuatu projek.',
    ringkasanEn:
      'Official notice to the PBT regarding the new appointment or change of Principal Submitting Person (PSP).',
    perkara:
      'PEMAKLUMAN PELANTIKAN / PERTUKARAN ORANG YANG MENGEMUKAKAN (PSP) BAGI {{NAMA_PROJEK}}',
    kandungan: `Ruj. Kami : {{RUJUKAN_KAMI}}
Ruj. Tuan : [No. Rujukan Fail PBT]
Tarikh    : {{TARIKH}}

PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}

Tuan/Puan,

PEMAKLUMAN PELANTIKAN / PERTUKARAN ORANG YANG MENGEMUKAKAN (PSP) BAGI {{NAMA_PROJEK}}

Dengan segala hormatnya perkara di atas adalah dirujuk.

2. Adalah dimaklumkan bahawa pemilik projek, {{NAMA_PEMILIK}}, telah melantik pihak kami, {{NAMA_FIRMA}}, sebagai Orang Yang Mengemukakan Utama (PSP) yang baharu bagi meneruskan urusan permohonan dan pemantauan projek di atas menggantikan perunding terdahulu berkuat kuasa pada {{TARIKH}}.

3. Bersama-sama ini dilampirkan dokumen sokongan berikut untuk rekod pihak Tuan/Puan:
   a) Surat pelepasan daripada perunding terdahulu (Letter of Release);
   b) Surat pelantikan rasmi daripada pihak pemilik;
   c) Salinan sijil pendaftaran profesional LAM / BEM yang masih sah tempoh.

4. Segala urusan surat-menyurat berkaitan projek ini selepas ini hendaklah dialamatkan kepada pihak kami.

Sekian, terima kasih.

Yang benar,


......................................................
({{NAMA_PERUNDING}})
Orang Yang Mengemukakan Utama (PSP)
{{NAMA_FIRMA}}`,
  },
  {
    id: 'surat-kebenaran-pemilik',
    kod: 'SR-09',
    kategori: 'permit',
    kategoriMs: 'Permit & Sementara',
    kategoriEn: 'Permit & Temporary',
    tajukMs: 'Surat Kebenaran Pemilik',
    tajukEn: "Owner's Consent Letter (Temporary Permit / Tenant Addition)",
    ringkasanMs:
      'Surat kebenaran rasmi daripada pemilik premis kepada penyewa bagi permohonan permit sementara atau tambahan binaan sementara di PBT.',
    ringkasanEn:
      'Official consent letter from the premise owner to the tenant for temporary permit or temporary structure addition at the PBT.',
    perkara: '{{NAMA_PROJEK}} - Kebenaran Pemilik',
    kandungan: `{{NAMA_PEMILIK}}
[Alamat Pemilik]

Kepada:
PENGARAH
JABATAN BANGUNAN
{{PBT_NAMA}},
{{PBT_ALAMAT}}                   Tarikh : {{TARIKH_RINGKAS}}

Tuan, Puan

Tajuk Projek : {{NAMA_PROJEK}}
Perkara : Surat Kebenaran Pemilik
.........................................................................................................

Dengan hormat saya merujuk perkara di atas.

2. Sukacita dimaklumkan (nama penyewa) ........................................................................................ (no. syarikat) ........................................................................... sebagai penyewa di premis saya yang beralamat seperti pada cadangan di atas telah berbincang dengan saya mengenai tambahan (jenis binaan sementara) .................................................................. Beliau juga berjanji akan bertanggungjawab sepenuhnya jika terjadi apa-apa kemalangan, kebakaran, kerosakan, kerugian atau masalah kelak berkaitan tambahan dan perubahan yang telah dibuat.

3. Sehubungan dengan itu, saya {{NAMA_PEMILIK}} (no. kad pengenalan) ........................................................................ sebagai pemilik premis yang beralamat seperti cadangan di atas bersetuju memberi kebenaran kepada beliau membuat tambahan dan perubahan tersebut dan memastikan penyewa mengembalikan kepada bentuk asal ini setelah tamat tempoh kelulusan permit.

Sekian, terima kasih.

Yang benar,


----------------------------------------------------------
({{NAMA_PEMILIK}})

Jawatan pemilik dalam syarikat : [Nyatakan jika syarikat]
No. Telefon Pemilik            : [No. Telefon]`,
  },
];
