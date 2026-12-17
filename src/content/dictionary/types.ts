import type { TermId } from '../terms';
import type { Level, Shortcut, Text } from '../types';

export type Category = 'faq' | 'tiles' | 'match' | 'scoring' | 'other' | 'yaku';

export interface DictionaryEntry {
  id: TermId;
  categories: Category[];
  level: Level;
  /** Further headings this entry covers; each is found by its own name. */
  topics?: TermId[];
  /** Other spellings people search for. */
  aliases?: string[];
  summary: Text;
  /** What can go wrong, shown before everything else. */
  risks?: Text[];
  points?: Text[];
  related?: TermId[];
  tryIt?: Shortcut;
}
