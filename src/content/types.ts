export type Language = 'en' | 'de';

export type Text = Record<Language, string>;

/** A link into another part of the app. */
export interface Shortcut {
  label: Text;
  path: string[];
}

export interface Term {
  /** Japanese name in the English alphabet. Absent when players only use the English name. */
  jp?: string;
  en: string;
  /** German meaning, shown next to the name. Yaku have none. */
  de?: string;
  kanji?: string;
  /** Set for things that players name in their own language. */
  leadsWith?: 'meaning';
}

export type Level = 'essential' | 'useful' | 'advanced' | 'niche';
