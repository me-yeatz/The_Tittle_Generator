import { INITIAL_FORM_DATA } from '../data/pbtData';
import { ProjectHistoryItem, TitleFormData } from '../types/tittle';

const HISTORY_STORAGE_KEY = 'tittle_project_history_v1';
const DRAFT_STORAGE_KEY = 'tittle_form_draft_v1';
const MAX_HISTORY_ITEMS = 50;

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
