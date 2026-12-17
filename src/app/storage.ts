import type { Language } from '../content/types';
import { TILE_KINDS, type TileKind } from '../engine/tiles';

export interface Settings {
  language: Language;
  theme: 'dark' | 'light';
  tileSet: 'regular' | 'black';
  tileMarks: boolean;
  reducedMotion: boolean;
  /** Tells at the table which discards leave one tile missing. */
  readyNotice: boolean;
  /** The tiles to practise in the drill for reading without marks. */
  readingKinds: TileKind[];
  /** Whether the player was asked to protect the progress in this browser. */
  askedToKeep: boolean;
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

export const STORAGE_KEY = 'fourteen';
const UNREADABLE_KEY = 'fourteen.broken';

const defaultState = (): SavedState => ({
  version: 1,
  settings: {
    language: 'en',
    theme: 'dark',
    tileSet: 'regular',
    tileMarks: true,
    reducedMotion: false,
    readyNotice: true,
    readingKinds: ['man', 'winds', 'dragons'],
    askedToKeep: false,
  },
  progress: { lessons: [], skills: [], drillBest: {} },
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const oneOf = <Value>(value: unknown, allowed: readonly Value[], fallback: Value): Value =>
  allowed.find((candidate) => candidate === value) ?? fallback;

const flag = (value: unknown, fallback: boolean): boolean =>
  typeof value === 'boolean' ? value : fallback;

function kindsIn(value: unknown, fallback: TileKind[]): TileKind[] {
  const kinds = TILE_KINDS.filter((kind) => Array.isArray(value) && value.includes(kind));
  return kinds.length > 0 ? kinds : fallback;
}

const textsIn = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];

const scoresIn = (value: unknown): Record<string, number> =>
  Object.fromEntries(
    Object.entries(isRecord(value) ? value : {}).filter(
      (entry): entry is [string, number] => Number.isInteger(entry[1]) && Number(entry[1]) >= 0,
    ),
  );

/** Accepts only what the app knows, since a save can also come from a pasted code. */
function migrate(saved: unknown): SavedState {
  if (!isRecord(saved) || saved.version !== 1) throw new Error('Unknown save format');
  const defaults = defaultState().settings;
  const settings = isRecord(saved.settings) ? saved.settings : {};
  const progress = isRecord(saved.progress) ? saved.progress : {};
  return {
    version: 1,
    settings: {
      language: oneOf(settings.language, ['en', 'de'], defaults.language),
      theme: oneOf(settings.theme, ['dark', 'light'], defaults.theme),
      tileSet: oneOf(settings.tileSet, ['regular', 'black'], defaults.tileSet),
      tileMarks: flag(settings.tileMarks, defaults.tileMarks),
      reducedMotion: flag(settings.reducedMotion, defaults.reducedMotion),
      readyNotice: flag(settings.readyNotice, defaults.readyNotice),
      readingKinds: kindsIn(settings.readingKinds, defaults.readingKinds),
      askedToKeep: flag(settings.askedToKeep, defaults.askedToKeep),
    },
    progress: {
      lessons: textsIn(progress.lessons),
      skills: textsIn(progress.skills),
      drillBest: scoresIn(progress.drillBest),
    },
  };
}

/** Turns a save into a code that survives being sent in a chat. */
export const toCode = (state: SavedState): string =>
  btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(state))));

/** Reads such a code, or gives null when it is damaged. */
export function fromCode(code: string): SavedState | null {
  try {
    const bytes = Uint8Array.from(atob(code.trim()), (letter) => letter.charCodeAt(0));
    return migrate(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }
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
