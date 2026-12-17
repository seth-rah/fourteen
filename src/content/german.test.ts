import { describe, expect, it } from 'vitest';
import { drills } from '../features/drills/drills';
import { terms } from './terms';
import { createRng } from '../engine/rng';
import { TILE_KINDS } from '../engine/tiles';

const ENGLISH_WORDS = [
  'sequences?|triplets?|quads?|simples?|terminals?|honors?',
  'winds|seat|prevailing|east|south|north|dragons?|white|green|red',
  'discards?|calls?|callen?|callst|callt|gecallte?|waits?|draws?|dealer|non-dealer',
  'wall|dead|deal-ins?|deposits?|indicators?|early|middle|late|trap|win|rate|chance (?!auf)',
  'skip|tile|tiles|efficiency|defense|fold\\w*|gefoldet|seven|pairs|double|multiple',
];
const ENGLISH = new RegExp(`(?<!\\p{L})(?:${ENGLISH_WORDS.join('|')})(?![\\p{L}])`, 'iu');
const UNIT_IN_LOWER_CASE = /(?<!\p{L})(?:han|fu)(?!\p{L})/u;

const LINK_TARGETS = /\[\[[^\]|]*(?:\||(?=\]\]))/g;
const TILES_AND_VALUES = /\{[^}]*\}/g;

/** Yaku have no German names. The longest come first, as some contain others. */
const yakuNames = Object.values(terms)
  .filter(({ de }) => !de)
  .flatMap(({ jp, en }) => [`(${en})`, jp ?? en])
  .sort((a, b) => b.length - a.length);

const readable = (text: string): string =>
  yakuNames.reduce(
    (rest, name) => rest.replaceAll(name, ''),
    text.replace(LINK_TARGETS, '').replace(TILES_AND_VALUES, ''),
  );

function germanTextsIn(value: unknown, seen = new Set<unknown>()): string[] {
  if (typeof value !== 'object' || value === null || seen.has(value)) return [];
  seen.add(value);
  const own = 'de' in value && typeof value.de === 'string' ? [value.de] : [];
  return [...own, ...Object.values(value).flatMap((inner) => germanTextsIn(inner, seen))];
}

const englishIn = (value: unknown): string[] =>
  germanTextsIn(value).filter((text) =>
    [ENGLISH, UNIT_IN_LOWER_CASE].some((mistake) => mistake.test(readable(text))),
  );

describe('German texts', () => {
  const modules = import.meta.glob(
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

  it('are found', () => {
    expect(
      germanTextsIn(Object.values(modules).map((module) => ({ ...(module as object) }))).length,
    ).toBeGreaterThan(900);
  });

  it.each(Object.entries(modules))('contain no English words: %s', (_, module) => {
    expect(englishIn({ ...(module as object) })).toEqual([]);
  });

  it.each(drills)('contain no English words on the cards of $id', ({ makeCard }) => {
    const rng = createRng(11);
    for (let index = 0; index < 150; index++) {
      const card = makeCard(rng, index % 2 === 1, TILE_KINDS);
      expect(englishIn({ ...card, win: undefined })).toEqual([]);
    }
  });
});
