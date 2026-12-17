import type { Language, Text } from '../content/types';
import { settings } from './store.svelte';

const LANGUAGE_PARAM = 'lang';

const isLanguage = (value: string | null): value is Language => value === 'en' || value === 'de';

/** The text in the chosen language, with `{name}` placeholders filled from `values`. */
export const t = (text: Text, values: Record<string, string | number> = {}): string =>
  Object.entries(values).reduce(
    (filled, [name, value]) => filled.replaceAll(`{${name}}`, String(value)),
    text[settings.language],
  );

export const formatNumber = (value: number): string => value.toLocaleString(settings.language);

export const formatChange = (value: number): string =>
  `${value > 0 ? '+' : ''}${formatNumber(value)}`;

/** Adopts `?lang=de` from a shared link, then removes it so a later manual switch survives reloads. */
export function adoptLanguageFromLink(): void {
  const url = new URL(location.href);
  const requested = url.searchParams.get(LANGUAGE_PARAM);
  if (isLanguage(requested)) settings.language = requested;
  if (requested === null) return;
  url.searchParams.delete(LANGUAGE_PARAM);
  history.replaceState(history.state, '', url);
}
