/**
 * Definisi jenis data teras untuk aplikasi TITTLE
 * Penjana Tajuk Pelan Pihak Berkuasa Tempatan (PBT) Malaysia
 */

export type Language = 'ms' | 'en';

export enum SubmissionCategory {
  PELAN_BANGUNAN = 'pelan_bangunan',
  KERJA_TANAH = 'kerja_tanah',
  JALAN_PARIT = 'jalan_parit',
  KEBENARAN_MERANCANG = 'kebenaran_merancang',
}

export enum WorkType {
  CADANGAN_BARU = 'cadangan_baru',
  TAMBAHAN_UBAHSUAI = 'tambahan_ubahsuai',
  PINDAAN_PELAN = 'pindaan_pelan',
  PERMIT_SEMENTARA = 'permit_sementara',
  BANGUNAN_SEMENTARA = 'bangunan_sementara',
}

export enum PbtStatus {
  AKTIF = 'aktif',
  FASA_1_1 = 'fasa_1_1',
  FASA_1_2 = 'fasa_1_2',
  BACKLOG = 'backlog',
}

export type AppView =
  | 'home'
  | 'pengenalan'
  | 'category'
  | 'generator'
  | 'preview'
  | 'templat-surat'
  | 'save-folder'
  | 'direktori'
  | 'sejarah'
  | 'terma';

export interface SuratQuickFillFields {
  pbtKod: string;
  rujukanKami: string;
  tarikh: string;
  namaProjek: string;
  namaPemilik: string;
  namaPerunding: string;
  namaFirma: string;
}

export interface SavedSuratProfile {
  id: string;
  createdAt: string;
  label: string;
  fields: SuratQuickFillFields;
}

export type SuratCategory =
  | 'permohonan'
  | 'pindaan'
  | 'permit'
  | 'ccc'
  | 'pentadbiran';

export interface SuratRasmiTemplate {
  id: string;
  kod: string;
  kategori: SuratCategory;
  kategoriMs: string;
  kategoriEn: string;
  tajukMs: string;
  tajukEn: string;
  ringkasanMs: string;
  ringkasanEn: string;
  perkara: string;
  kandungan: string;
}

export type PbtIconKey =
  | 'landmark'
  | 'building2'
  | 'building'
  | 'compass'
  | 'anchor'
  | 'plane'
  | 'trees'
  | 'mountain'
  | 'mapPin'
  | 'warehouse'
  | 'waves'
  | 'sprout';

export interface PbtInfo {
  kod: string;
  namaPenuh: string;
  bandar: string;
  iconKey: PbtIconKey;
  status: PbtStatus;
  fasaLabel: string;
  fasaLabelEn: string;
  kategoriAktif: string;
  notaFormat: string;
  notaFormatEn: string;
  contohPoskod: string;
  alamat: string;
}

export interface BuildingOption {
  value: string;
  labelMs: string;
  labelEn: string;
  kategoriMs: 'Kediaman' | 'Komersial' | 'Industri';
  kategoriEn: 'Residential' | 'Commercial' | 'Industrial';
}

export interface TitleFormData {
  pbtKod: string;
  jenisKerja: WorkType;
  jenisBinaanSementara: string;
  jenisBangunanSementara: string;
  tujuanBangunanSementara: string;
  jenisBangunan: string;
  bilanganTingkat: string;
  noLot: string;
  noRumah: string;
  namaJalan: string;
  namaTaman: string;
  seksyen: string;
  poskod: string;
  namaPemilik: string;
}

export interface ValidationResult {
  isValid: boolean;
  missingFields: Array<{
    field: keyof TitleFormData;
    labelMs: string;
    labelEn: string;
  }>;
}

export interface SmartRuleNote {
  labelMs: string;
  labelEn: string;
  applied: boolean;
  detailMs: string;
  detailEn: string;
}

export interface GeneratedTitleResult {
  tajukPenuh: string;
  barisCad: string[];
  jumlahAksara: number;
  jumlahPerkataan: number;
  validation: ValidationResult;
  notaLogik: SmartRuleNote[];
}

export interface ProjectHistoryItem {
  id: string;
  createdAt: string;
  pbtKod: string;
  jenisKerja: WorkType;
  tajukPenuh: string;
  jumlahAksara: number;
  formData: TitleFormData;
}

export interface SamplePreset {
  id: string;
  labelMs: string;
  labelEn: string;
  ringkasanMs: string;
  ringkasanEn: string;
  data: TitleFormData;
}
