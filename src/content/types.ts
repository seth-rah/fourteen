export type Language = 'en' | 'de';

export type Text = Record<Language, string>;

export interface Term {
  /** Japanese name in the English alphabet. Absent when players only use the English name. */
  jp?: string;
  en: string;
  kanji?: string;
}

export type Level = 'essential' | 'useful' | 'advanced' | 'niche';
