import type { StudioKind } from '../data/courseData';

export const STORAGE_KEY = 'comp351-course-studio-v1';

export interface SavedProgress {
  lectures: number[];
  labs: number[];
  gates: number[];
}

export interface StudioJournalData {
  a: string;
  b: string;
  notes: string;
}

export function loadProgress(): { data: SavedProgress; storageAvailable: boolean } {
  const fallback: SavedProgress = { lectures: [], labs: [], gates: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { data: fallback, storageAvailable: true };
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      data: {
        lectures: Array.isArray(parsed.lectures) ? parsed.lectures : [],
        labs: Array.isArray(parsed.labs) ? parsed.labs : [],
        gates: Array.isArray(parsed.gates) ? parsed.gates : [],
      },
      storageAvailable: true,
    };
  } catch {
    return { data: fallback, storageAvailable: false };
  }
}

export function saveProgress(data: SavedProgress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function loadJournal(kind: StudioKind): StudioJournalData {
  const fallback: StudioJournalData = { a: '', b: '', notes: '' };
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}-journal-${kind}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StudioJournalData>;
    return {
      a: typeof parsed.a === 'string' ? parsed.a : '',
      b: typeof parsed.b === 'string' ? parsed.b : '',
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return fallback;
  }
}

export function saveJournal(kind: StudioKind, data: StudioJournalData): boolean {
  try {
    localStorage.setItem(`${STORAGE_KEY}-journal-${kind}`, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
