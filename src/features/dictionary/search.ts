import { dictionary, type DictionaryEntry } from '../../content/dictionary';
import { terms, type TermId } from '../../content/terms';
import type { Language } from '../../content/types';

export interface SearchResult {
  entry: DictionaryEntry;
  /** The heading that matched: the entry itself or one of its topics. */
  title: TermId;
}

const MARKUP = /\{[^}]*\}|\[\[[^\]|]*\||[[\]]/g;

/** Ignores case, accents, punctuation, spaces and the spelling of long vowels. */
const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}]/gu, '')
    .replace(/ou/g, 'o')
    .replace(/([aeiou])\1+/g, '$1');

/** Lower is better. */
const enum Rank {
  ExactTitle,
  TitleStart,
  TitlePart,
  Alias,
  Text,
  None,
}

function titleRank(id: TermId, query: string, language: Language): Rank {
  const { jp = '', en, de = '', kanji = '' } = terms[id];
  const names = [jp, en, kanji, language === 'de' ? de : ''].map(normalize).filter(Boolean);
  if (names.some((name) => name === query)) return Rank.ExactTitle;
  if (names.some((name) => name.startsWith(query))) return Rank.TitleStart;
  return names.some((name) => name.includes(query)) ? Rank.TitlePart : Rank.None;
}

function bodyRank(entry: DictionaryEntry, query: string, language: Language): Rank {
  if (entry.aliases?.some((alias) => normalize(alias).includes(query))) return Rank.Alias;
  const body = [entry.summary, ...(entry.risks ?? []), ...(entry.points ?? [])]
    .map((text) => text[language].replace(MARKUP, ''))
    .join(' ');
  return normalize(body).includes(query) ? Rank.Text : Rank.None;
}

function bestMatch(entry: DictionaryEntry, query: string, language: Language) {
  const titles = [entry.id, ...(entry.topics ?? [])].map((title) => ({
    title,
    rank: titleRank(title, query, language),
  }));
  const best = titles.reduce((a, b) => (b.rank < a.rank ? b : a));
  if (best.rank !== Rank.None) return { entry, ...best };
  return { entry, title: entry.id, rank: bodyRank(entry, query, language) };
}

/** Title matches come first, then other spellings, then matches inside the text. */
export function searchEntries(input: string, language: Language): SearchResult[] {
  const query = normalize(input);
  if (query === '') return dictionary.map((entry) => ({ entry, title: entry.id }));
  return dictionary
    .map((entry) => bestMatch(entry, query, language))
    .filter(({ rank }) => rank !== Rank.None)
    .sort((a, b) => a.rank - b.rank)
    .map(({ entry, title }) => ({ entry, title }));
}
