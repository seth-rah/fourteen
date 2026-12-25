import type { Language } from './types';

/** Everything the app exports that may contain texts, by file. */
export const textModules = import.meta.glob(
  [
    './**/*.ts',
    '../tracks/**/*.ts',
    '../features/*/*.ts',
    '!**/*.test.ts',
    '!**/*.testkit.ts',
    '!**/*.svelte.ts',
    '!**/main.ts',
  ],
  { eager: true },
);

/** Every text in this language, however deep it is nested. */
export function textsIn(value: unknown, language: Language, seen = new Set<unknown>()): string[] {
  if (typeof value !== 'object' || value === null || seen.has(value)) return [];
  seen.add(value);
  const text = (value as Partial<Record<Language, unknown>>)[language];
  const own = typeof text === 'string' ? [text] : [];
  return [...own, ...Object.values(value).flatMap((inner) => textsIn(inner, language, seen))];
}
