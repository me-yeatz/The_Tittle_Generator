import { INITIAL_FORM_DATA, SELANGOR_PBTS } from '../data/pbtData';
import {
  ProjectHistoryItem,
  SavedSuratProfile,
  SuratQuickFillFields,
  TitleFormData,
} from '../types/tittle';

const HISTORY_STORAGE_KEY = 'tittle_project_history_v1';
const DRAFT_STORAGE_KEY = 'tittle_form_draft_v1';
const SAVED_SURAT_PROFILES_KEY = 'tittle_saved_surat_profiles_v1';
const SURAT_DRAFT_KEY = 'tittle_surat_quickfill_draft_v1';
const MAX_HISTORY_ITEMS = 50;

export const INITIAL_SURAT_QUICKFILL: SuratQuickFillFields = {
  pbtKod: SELANGOR_PBTS[0].kod,
  rujukanKami: '',
  tarikh: '',
  namaProjek: '',
  namaPemilik: '',
  namaPerunding: '',
  namaFirma: '',
};

/**
 * Memuatkan sejarah tajuk projek daripada localStorage
 */
export function loadProjectHistory(): ProjectHistoryItem[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Menyimpan senarai sejarah projek ke localStorage
 */
export function saveProjectHistory(items: ProjectHistoryItem[]): void {
  try {
    window.localStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)),
    );
  } catch {
    // Abaikan ralat kuota storan pelayar
  }
}

/**
 * Memuatkan draf borang terakhir pengguna
 */
export function loadFormDraft(): TitleFormData {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return INITIAL_FORM_DATA;
    const parsed = JSON.parse(raw) as Partial<TitleFormData>;
    return {
      ...INITIAL_FORM_DATA,
      ...parsed,
    };
  } catch {
    return INITIAL_FORM_DATA;
  }
}

/**
 * Menyimpan draf borang semasa secara automatik
 */
export function saveFormDraft(data: TitleFormData): void {
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Abaikan ralat kuota storan pelayar
  }
}

export function loadSuratQuickFillDraft(): SuratQuickFillFields {
  try {
    const raw = window.localStorage.getItem(SURAT_DRAFT_KEY);
    if (!raw) return INITIAL_SURAT_QUICKFILL;
    const parsed = JSON.parse(raw) as Partial<SuratQuickFillFields>;
    return {
      ...INITIAL_SURAT_QUICKFILL,
      ...parsed,
    };
  } catch {
    return INITIAL_SURAT_QUICKFILL;
  }
}

export function saveSuratQuickFillDraft(fields: SuratQuickFillFields): void {
  try {
    window.localStorage.setItem(SURAT_DRAFT_KEY, JSON.stringify(fields));
  } catch {
    // Abaikan ralat kuota storan pelayar
  }
}

export function loadSavedSuratProfiles(): SavedSuratProfile[] {
  try {
    const raw = window.localStorage.getItem(SAVED_SURAT_PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSavedSuratProfiles(items: SavedSuratProfile[]): void {
  try {
    window.localStorage.setItem(
      SAVED_SURAT_PROFILES_KEY,
      JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)),
    );
  } catch {
    // Abaikan ralat kuota storan pelayar
  }
}
