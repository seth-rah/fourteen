import type { Language, Text } from './types';

/** Tiles, links and values look different on screen than in the source. */
const MARKUP = /(?:\{[^}]*\}|\[\[[^\]]*\]\])[.,:;!?]*/;

const escaped = (plain: string): string => plain.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const patternOf = (text: Text, language: Language): string =>
  text[language]
    .split(MARKUP)
    .map((part) => escaped(part.trim()))
    .join('.*');

/** Finds a text of the app on screen, so that a test does not repeat its wording. */
export const wording = (text: Text, language: Language = 'en'): RegExp =>
  new RegExp(patternOf(text, language));

export const startingWith = (text: Text, language: Language = 'en'): RegExp =>
  new RegExp(`^${patternOf(text, language)}`);

/** Finds several texts in this order, with anything in between. */
export const inThisOrder = (...texts: Text[]): RegExp =>
  new RegExp(texts.map((text) => patternOf(text, 'en')).join('.*'));

export const oneOf = (...texts: Text[]): RegExp =>
  new RegExp(texts.map((text) => patternOf(text, 'en')).join('|'));
