import type { Language, Text } from './types';

type Values = Record<string, string | number | Text>;

function replaceAll(text: Text, values: Values, language: Language): string {
  return Object.entries(values).reduce(
    (filled, [name, value]) =>
      filled.replaceAll(`{${name}}`, String(typeof value === 'object' ? value[language] : value)),
    text[language],
  );
}

/** Puts values into both languages. Values may contain tile markers such as `{5p}`. */
export const fill = (text: Text, values: Values): Text => ({
  en: replaceAll(text, values, 'en'),
  de: replaceAll(text, values, 'de'),
});
