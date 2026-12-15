import type { TermId } from '../terms';
import type { Level } from '../types';
import { yakuEntries, type YakuEntry, type YakuTab } from '../yaku';
import { matchEntries } from './match';
import { otherEntries } from './other';
import { scoringEntries } from './scoring';
import { tileEntries } from './tiles';
import type { DictionaryEntry } from './types';

export type { Category, DictionaryEntry } from './types';

const writtenEntries = [...matchEntries, ...tileEntries, ...scoringEntries, ...otherEntries];

const LEVEL_OF_TAB: Record<YakuTab, Level> = {
  bonus: 'essential',
  '1': 'useful',
  '2': 'advanced',
  '3-6': 'advanced',
  yakuman: 'niche',
  'double-yakuman': 'niche',
  ryuukyoku: 'advanced',
};

const YAKU_LEVELS: Partial<Record<TermId, Level>> = {
  tanyao: 'essential',
  pinfu: 'essential',
  'menzen-tsumo': 'essential',
  'double-riichi': 'useful',
  chiitoitsu: 'useful',
  toitoi: 'useful',
  sanshoku: 'useful',
  ittsuu: 'useful',
  honitsu: 'useful',
};

const coveredIds = (entry: DictionaryEntry): TermId[] => [entry.id, ...(entry.topics ?? [])];

const covered = new Set(writtenEntries.flatMap(coveredIds));

const fromYaku = ({ id, tab, summary }: YakuEntry): DictionaryEntry => ({
  id,
  categories: ['yaku'],
  level: YAKU_LEVELS[id] ?? LEVEL_OF_TAB[tab],
  summary,
  related: ['yaku', 'han'],
});

export const dictionary: DictionaryEntry[] = [
  ...writtenEntries,
  ...yakuEntries.filter(({ id }) => !covered.has(id)).map(fromYaku),
];

const entryByTerm = new Map(
  dictionary.flatMap((entry) => coveredIds(entry).map((id) => [id, entry] as const)),
);

/** The entry that explains a term, which may be a topic inside a shared entry. */
export const entryFor = (id: string): DictionaryEntry | undefined => entryByTerm.get(id as TermId);
