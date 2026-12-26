import fc from 'fast-check';
import { cal, tilesToHand } from 'mahjong-tile-efficiency';
import { describe, expect, it } from 'vitest';
import { bestArrangement, finishingTypes, shapeKind } from './arrangement';
import { createRng, shuffle } from './rng';
import { isComplete } from './shape';
import { compareCodes, formatTiles, parseTiles, TILE_TYPES, type TileCode } from './tiles';

const wall = TILE_TYPES.flatMap((type) => [type, type, type, type]);
const hands = fc
  .constantFrom(13, 14)
  .chain((size) => fc.shuffledSubarray(wall.slice(), { minLength: size, maxLength: size }));

const inOrder = (codes: TileCode[]) => formatTiles([...codes].sort(compareCodes));

describe('splitting a hand into blocks', () => {
  it('is never further from a win than the library says, and nearly always equal', () => {
    const rng = createRng(1);
    const HANDS = 2000;
    let closer = 0;
    for (let index = 0; index < HANDS; index++) {
      const hand = shuffle(rng, wall).slice(0, 13 + (index % 2));
      const distance = cal.calShantenMenzu(tilesToHand(hand), Math.floor(hand.length / 3));
      const own = bestArrangement(hand).missing - 1;
      expect(own, inOrder(hand)).toBeLessThanOrEqual(distance);
      if (own < distance) closer++;
    }
    expect(closer).toBeLessThan(HANDS / 200);
  });

  it('finds the shortest way to a win where the library misses it', () => {
    expect(bestArrangement(parseTiles('245568m1p48999s7z')).missing).toBe(4);
    const won = parseTiles('234m55m678m999s1p23p');
    expect(isComplete(won)).toBe(true);
  });

  it('uses every tile exactly once and only real blocks', () => {
    fc.assert(
      fc.property(hands, (hand) => {
        const { blocks, loose } = bestArrangement(hand);
        expect(inOrder([...blocks.flat(), ...loose])).toBe(inOrder(hand));
        for (const block of blocks) expect(shapeKind(block), formatTiles(block)).not.toBeNull();
      }),
      { numRuns: 200 },
    );
  });

  it('keeps blocks that are known already, but never at the cost of a tile', () => {
    const rng = createRng(2);
    for (let index = 0; index < 200; index++) {
      const hand = shuffle(rng, wall).slice(0, 13);
      const { blocks } = bestArrangement(hand.slice(0, 12));
      expect(bestArrangement(hand, [], blocks).missing).toBe(bestArrangement(hand).missing);
    }
    const hand = parseTiles('4456p');
    const splitOf = (known: string) =>
      bestArrangement(hand, [], [parseTiles(known)]).blocks.map(formatTiles);
    expect(splitOf('456p')).toContain('456p');
  });

  it('shows what a tempting block costs', () => {
    const hand = parseTiles('23456p777s123m99m');
    expect(bestArrangement(hand)).toMatchObject({ missing: 1, chances: 7 });
    for (const good of ['234p', '56p', '23p', '456p']) {
      expect(bestArrangement(hand, [parseTiles(good)]).missing, good).toBe(1);
    }
    const tempting = bestArrangement(hand, [parseTiles('345p')]);
    expect(tempting.missing).toBe(2);
    expect(formatTiles(tempting.loose)).toBe('26p');
  });
});

it.each([
  ['45p', 'two-sided', '36p'],
  ['46p', 'middle', '5p'],
  ['12p', 'edge', '3p'],
  ['89s', 'edge', '7s'],
  ['55z', 'pair', '5z'],
])('knows that %s is %s and takes %s', (block, kind, takes) => {
  expect(shapeKind(parseTiles(block))).toBe(kind);
  expect(formatTiles(finishingTypes(parseTiles(block)))).toBe(takes);
});
