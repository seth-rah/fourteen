import type { Category, DictionaryEntry } from '../../content/dictionary';
import type { TermId } from '../../content/terms';
import type { Level } from '../../content/types';

/** Kept outside the page so that going back from an entry restores the list. */
export const filters = $state<{ query: string; category: Category | 'all'; level: Level | 'all' }>({
  query: '',
  category: 'all',
  level: 'all',
});

export const matchesFilters = ({ categories, level }: DictionaryEntry): boolean =>
  (filters.category === 'all' || categories.includes(filters.category)) &&
  (filters.level === 'all' || filters.level === level);

/** The entry or topic that was open last. */
export const reading = $state<{ last: TermId | null }>({ last: null });
