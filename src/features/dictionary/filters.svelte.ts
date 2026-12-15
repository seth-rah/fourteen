import type { Category } from '../../content/dictionary';
import type { Level } from '../../content/types';

/** Kept outside the page so that going back from an entry restores the list. */
export const filters = $state<{ query: string; category: Category | 'all'; level: Level | 'all' }>({
  query: '',
  category: 'all',
  level: 'all',
});
