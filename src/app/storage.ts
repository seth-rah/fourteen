import type { Language } from '../content/types';

export interface Settings {
  language: Language;
  theme: 'dark' | 'light';
  tileSet: 'regular' | 'black';
  tileMarks: boolean;
  reducedMotion: boolean;
}

export interface Progress {
  lessons: string[];
  skills: string[];
  drillBest: Record<string, number>;
}

export interface SavedState {
  version: 1;
  settings: Settings;
  progress: Progress;
}

const STORAGE_KEY = 'fourteen';
const UNREADABLE_KEY = 'fourteen.broken';

const defaultState = (): SavedState => ({
  version: 1,
  settings: {
    language: 'en',
    theme: 'dark',
    tileSet: 'regular',
    tileMarks: true,
    reducedMotion: false,
  },
  progress: { lessons: [], skills: [], drillBest: {} },
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function migrate(saved: unknown): SavedState {
  if (!isRecord(saved) || saved.version !== 1) throw new Error('Unknown save format');
  const defaults = defaultState();
  return {
    version: 1,
    settings: { ...defaults.settings, ...(isRecord(saved.settings) ? saved.settings : {}) },
    progress: { ...defaults.progress, ...(isRecord(saved.progress) ? saved.progress : {}) },
  };
}

export function loadState(): SavedState {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    return raw === null ? defaultState() : migrate(JSON.parse(raw));
  } catch {
    if (raw !== null) trySet(UNREADABLE_KEY, raw);
    return defaultState();
  }
}

export function saveState(state: SavedState): void {
  trySet(STORAGE_KEY, JSON.stringify(state));
}

/** Browsers refuse storage in some private modes; the app keeps working without it. */
function trySet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}
