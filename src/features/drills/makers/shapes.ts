import type { Text } from '../../../content/types';
import { pick, randomInt, shuffle, type Rng } from '../../../engine/rng';
import {
  bestArrangement,
  finishingTypes,
  isFinishable,
  partsOf,
  shapeKind,
  unfinishedBlocks,
} from '../../../engine/arrangement';
import { shanten, splitIntoBlocks, usefulTypes, waits } from '../../../engine/shape';
import {
  compareCodes,
  formatTiles,
  isHonor,
  rankOf,
  sequenceFrom,
  startsSequence,
  suitOf,
  TILE_TYPES,
  type TileCode,
  type TileType,
} from '../../../engine/tiles';
import {
  mapOptions,
  tryUntilFound,
  withWrongAnswers,
  type BlockCard,
  type CardMaker,
  type QuestionCard,
} from '../card';

const COPIES = 4;
const GROUPS = 4;

const notation = (tiles: TileCode[]): string => formatTiles([...tiles].sort(compareCodes));
const marker = (tiles: TileCode[]): string => `{${notation(tiles)}}`;

const countOf = (tiles: TileType[], type: TileType): number =>
  tiles.filter((tile) => tile === type).length;

const fitsTheSet = (tiles: TileType[]): boolean =>
  tiles.every((type) => countOf(tiles, type) <= COPIES);

function randomGroup(rng: Rng, types: TileType[]): TileType[] {
  const start = pick(rng, types);
  return startsSequence(start) && rng() < 0.75 ? sequenceFrom(start) : [start, start, start];
}

/** A finished hand of four groups and one pair. */
function finishedHand(rng: Rng): TileType[] {
  return tryUntilFound(() => {
    const pair = pick(rng, [...TILE_TYPES]);
    const groups = Array.from({ length: GROUPS }, () => randomGroup(rng, [...TILE_TYPES]));
    const hand = [pair, pair, ...groups.flat()];
    return fitsTheSet(hand) ? hand : null;
  });
}

const withoutOne = (tiles: TileType[], index: number): TileType[] => tiles.toSpliced(index, 1);

/** The blocks and loose tiles of a hand, where they belong in a sorted hand. */
const sortedParts = (hand: TileType[]): TileCode[][] =>
  partsOf(bestArrangement(hand)).sort(([a], [b]) => compareCodes(a!, b!));

/** Easy cards show the blocks apart, hard ones leave finding them to the player. */
const shownHand = (hand: TileType[], isHard: boolean): string =>
  isHard ? notation(hand) : sortedParts(hand).map(notation).join('|');

/** Seven Pairs and Thirteen Orphans are not made of blocks. */
const isClosestByBlocks = (hand: TileType[]): boolean =>
  bestArrangement(hand).missing === shanten(hand) + 1;

/** Swaps some tiles of a finished hand for random ones. */
function disturbed(rng: Rng, hand: TileType[], swaps: number): TileType[] | null {
  const kept = shuffle(rng, hand).slice(swaps);
  const result = [...kept, ...Array.from({ length: swaps }, () => pick(rng, TILE_TYPES))];
  return fitsTheSet(result) ? result : null;
}

/** Whether the split that an easy card shows has a place for this tile. */
function isPlaceVisible(hand: TileType[], missing: TileType): boolean {
  const { blocks, loose } = bestArrangement(hand);
  return [...unfinishedBlocks(blocks).flatMap(finishingTypes), ...loose].includes(missing);
}

export const makeCompletionCard: CardMaker = (rng, isHard) =>
  tryUntilFound((): QuestionCard | null => {
    const finished = finishedHand(rng);
    const removed = randomInt(rng, finished.length);
    const missing = finished[removed]!;
    const hand = withoutOne(finished, removed);
    const waiting = waits(hand, 4);
    const suits = new Set(hand.map(suitOf));
    const wrong = TILE_TYPES.filter(
      (type) =>
        !waiting.includes(type) &&
        countOf(hand, type) < COPIES &&
        (isHonor(type)
          ? hand.includes(type)
          : suits.has(suitOf(type)) && Math.abs(rankOf(type) - rankOf(missing)) <= 3),
    );
    const answers = withWrongAnswers(missing, shuffle(rng, wrong));
    const blocks = splitIntoBlocks(finished) as TileType[][] | null;
    if (!answers || !blocks || !isClosestByBlocks(hand)) return null;
    if (!isHard && !isPlaceVisible(hand, missing)) return null;
    const winning = marker(waiting);
    const all = blocks.map(marker).join(' ');
    return {
      topic: notation(hand),
      question: {
        en: 'Four groups and one pair: which tile completes this hand?',
        de: 'Vier Gruppen und ein Paar: Welcher Stein macht diese Hand fertig?',
      },
      tiles: [shownHand(hand, isHard)],
      options: mapOptions(answers, (type) => ({ tiles: type })),
      why:
        waiting.length === 1
          ? {
              en: `Only {${missing}} completes it: ${all}`,
              de: `Nur {${missing}} macht sie fertig: ${all}`,
            }
          : {
              en: `These all complete it: ${winning}. With {${missing}}: ${all}`,
              de: `Damit wird sie fertig: ${winning}. Mit {${missing}}: ${all}`,
            },
    };
  });

const MISSING_TILES = [1, 2, 3, 4];

const distanceName = (missing: number): Text => ({
  en: missing === 1 ? 'Tenpai' : `${missing - 1}-shanten`,
  de: missing === 1 ? 'Tenpai' : `${missing - 1}-Shanten`,
});

export const makeDistanceCard: CardMaker = (rng, isHard) =>
  tryUntilFound((): QuestionCard | null => {
    const missing = pick(rng, MISSING_TILES);
    const finished = finishedHand(rng);
    const hand = disturbed(rng, withoutOne(finished, randomInt(rng, finished.length)), missing - 1);
    if (!hand || shanten(hand) + 1 !== missing || !isClosestByBlocks(hand)) return null;
    const answers = withWrongAnswers(missing, shuffle(rng, MISSING_TILES))!;
    const blocks = sortedParts(hand).map(marker).join(' ');
    const name = distanceName(missing);
    return {
      topic: notation(hand),
      question: {
        en: 'How far away is this hand?',
        de: 'Wie weit ist diese Hand weg?',
      },
      tiles: [shownHand(hand, isHard)],
      options: mapOptions(answers, (count) => ({ label: distanceName(count) })),
      why:
        missing === 1
          ? {
              en: `${blocks} You need one more tile, and then you win. That’s ${name.en}.`,
              de: `${blocks} Dir fehlt ein Stein, dann gewinnst du. Das ist ${name.de}.`,
            }
          : {
              en: `${blocks} You need ${missing} more tiles to win. That’s ${name.en}.`,
              de: `${blocks} Dir fehlen noch ${missing} Steine zum Gewinnen. Das ist ${name.de}.`,
            },
    };
  });

interface Discard {
  type: TileType;
  shanten: number;
  helpful: number;
}

function rankDiscards(hand: TileType[]): Discard[] {
  return [...new Set(hand)]
    .map((type) => {
      const rest = withoutOne(hand, hand.indexOf(type));
      const helpful = usefulTypes(rest, 4).reduce(
        (sum, useful) => sum + COPIES - countOf(hand, useful),
        0,
      );
      return { type, shanten: shanten(rest), helpful };
    })
    .sort((a, b) => a.shanten - b.shanten || b.helpful - a.helpful);
}

const isEquallyGood = (a: Discard, b: Discard): boolean =>
  a.shanten === b.shanten && a.helpful === b.helpful;

export const makeDiscardCard: CardMaker = (rng) =>
  tryUntilFound((): QuestionCard | null => {
    const hand = disturbed(rng, finishedHand(rng), 2);
    if (!hand || shanten(hand) < 1) return null;
    const [best, ...rest] = rankDiscards(hand);
    if (!best || rest.length < 2 || isEquallyGood(best, rest[0]!)) return null;
    const answers = withWrongAnswers(
      best.type,
      shuffle(rng, rest).map(({ type }) => type),
    );
    if (!answers) return null;
    return {
      topic: notation(hand),
      question: {
        en: 'Which discard leads to Tenpai fastest?',
        de: 'Welcher Abwurf führt am schnellsten zu Tenpai?',
      },
      tiles: [notation(hand)],
      options: mapOptions(answers, (type) => ({ tiles: type })),
      why: {
        en: `Without {${best.type}} you’re ${distanceName(best.shanten + 1).en}. Number of tiles that bring you closer to Tenpai: ${best.helpful}. Every other discard is slower.`,
        de: `Ohne {${best.type}} bist du ${distanceName(best.shanten + 1).de}. So viele Steine bringen dich näher an Tenpai: ${best.helpful}. Jeder andere Abwurf ist langsamer.`,
      },
    };
  });

const LONG_RUN = 5;

/** Five neighbours in a row can be split in more than one way. */
const hasLongRun = (hand: TileType[]): boolean =>
  hand.some(
    (start) =>
      !isHonor(start) &&
      Array.from({ length: LONG_RUN }, (_, step) => rankOf(start) + step).every((rank) =>
        hand.includes(`${rank}${suitOf(start)}` as TileType),
      ),
  );

function isGoodExercise(hand: TileType[], isHard: boolean): boolean {
  const arrangement = bestArrangement(hand);
  const { blocks, loose, missing } = arrangement;
  if (!isFinishable(arrangement)) return false;
  if (blocks.filter((block) => shapeKind(block) === 'pair').length !== 1) return false;
  if (missing === 1) return loose.length === 0 && isHard === hasLongRun(hand);
  return isHard && missing === 2 && loose.length === 1 && unfinishedBlocks(blocks).length === 2;
}

export const makeBlockCard: CardMaker<BlockCard> = (rng, isHard) =>
  tryUntilFound(() => {
    const finished = finishedHand(rng);
    const swaps = isHard ? randomInt(rng, 2) : 0;
    const hand = disturbed(rng, withoutOne(finished, randomInt(rng, finished.length)), swaps);
    if (!hand || !isGoodExercise(hand, isHard)) return null;
    return { topic: notation(hand), blocks: [...hand].sort(compareCodes) };
  });
