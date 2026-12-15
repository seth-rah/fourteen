import { pick, randomInt, shuffle, type Rng } from '../../../engine/rng';
import { shanten, splitIntoBlocks, usefulTypes, waits } from '../../../engine/shape';
import {
  compareCodes,
  formatTiles,
  isHonor,
  rankOf,
  suitOf,
  TILE_TYPES,
  type TileType,
} from '../../../engine/tiles';
import {
  inBothLanguages,
  mapOptions,
  tryUntilFound,
  withWrongAnswers,
  type Card,
  type CardMaker,
} from '../card';

const COPIES = 4;
const EASY_SIZE = 8;
const FULL_SIZE = 14;

const notation = (tiles: TileType[]): string => formatTiles([...tiles].sort(compareCodes));
const marker = (tiles: TileType[]): string => `{${notation(tiles)}}`;

const countOf = (tiles: TileType[], type: TileType): number =>
  tiles.filter((tile) => tile === type).length;

const fitsTheSet = (tiles: TileType[]): boolean =>
  tiles.every((type) => countOf(tiles, type) <= COPIES);

function randomGroup(rng: Rng, types: TileType[]): TileType[] {
  const start = pick(rng, types);
  const startsSequence = !isHonor(start) && rankOf(start) <= 7 && rng() < 0.75;
  return startsSequence
    ? [0, 1, 2].map((step) => `${rankOf(start) + step}${suitOf(start)}` as TileType)
    : [start, start, start];
}

/** A finished hand: groups plus one pair. Small hands stay within one suit. */
function finishedHand(rng: Rng, size: number): TileType[] {
  const suit = pick(rng, ['m', 'p', 's'] as const);
  const types = TILE_TYPES.filter((type) => size === FULL_SIZE || suitOf(type) === suit);
  return tryUntilFound(() => {
    const pair = pick(rng, types);
    const groups = Array.from({ length: Math.floor(size / 3) }, () => randomGroup(rng, types));
    const hand = [pair, pair, ...groups.flat()];
    return fitsTheSet(hand) ? hand : null;
  });
}

const withoutOne = (tiles: TileType[], index: number): TileType[] => tiles.toSpliced(index, 1);

/** Swaps some tiles of a finished hand for random ones. */
function disturbed(rng: Rng, hand: TileType[], swaps: number): TileType[] | null {
  const kept = shuffle(rng, hand).slice(swaps);
  const result = [...kept, ...Array.from({ length: swaps }, () => pick(rng, TILE_TYPES))];
  return fitsTheSet(result) ? result : null;
}

const makeCompletionCard: CardMaker = (rng, isHard) =>
  tryUntilFound((): Card | null => {
    const finished = finishedHand(rng, isHard ? FULL_SIZE : EASY_SIZE);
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
    if (!answers || !blocks) return null;
    const all = blocks.map(marker).join(' ');
    return {
      question: {
        en: 'Which tile completes this hand?',
        de: 'Welcher Stein macht diese Hand fertig?',
      },
      tiles: [notation(hand)],
      options: mapOptions(answers, (type) => ({ tiles: type })),
      why: inBothLanguages((language) =>
        language === 'en'
          ? `Then every block is done: ${all}`
          : `Dann ist jeder Block fertig: ${all}`,
      ),
    };
  });

const DISTANCES = [1, 2, 3] as const;

const makeDistanceCard: CardMaker = (rng, isHard) =>
  tryUntilFound((): Card | null => {
    const wanted = pick(rng, DISTANCES);
    const finished = finishedHand(rng, isHard ? FULL_SIZE : EASY_SIZE);
    const hand = disturbed(rng, withoutOne(finished, randomInt(rng, finished.length)), wanted - 1);
    if (!hand || shanten(hand) + 1 !== wanted) return null;
    const helpful = marker(usefulTypes(hand, 4).slice(0, 5));
    const others = DISTANCES.filter((distance) => distance !== wanted);
    return {
      question: {
        en: 'How many tiles are missing at least?',
        de: 'Wie viele Steine fehlen mindestens?',
      },
      tiles: [notation(hand)],
      options: mapOptions([wanted, others[0]!, others[1]!], (distance) => ({
        label: { en: String(distance), de: String(distance) },
      })),
      why:
        wanted === 1
          ? { en: `It only needs ${helpful}.`, de: `Es fehlt nur noch ${helpful}.` }
          : {
              en: `${wanted} tiles. Helpful next, for example: ${helpful}`,
              de: `${wanted} Steine. Als Nächstes hilft zum Beispiel: ${helpful}`,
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

const makeDiscardCard: CardMaker = (rng) =>
  tryUntilFound((): Card | null => {
    const hand = disturbed(rng, finishedHand(rng, FULL_SIZE), 2);
    if (!hand || shanten(hand) < 0) return null;
    const [best, ...rest] = rankDiscards(hand);
    if (!best || rest.length < 2 || isEquallyGood(best, rest[0]!)) return null;
    const answers = withWrongAnswers(
      best.type,
      shuffle(rng, rest).map(({ type }) => type),
    );
    if (!answers) return null;
    return {
      question: { en: 'Which tile do you discard?', de: 'Welchen Stein wirfst du ab?' },
      tiles: [notation(hand)],
      options: mapOptions(answers, (type) => ({ tiles: type })),
      why: {
        en: `Without {${best.type}}, ${best.helpful} tiles still help you. That is the most.`,
        de: `Ohne {${best.type}} helfen dir noch ${best.helpful} Steine. Mehr geht nicht.`,
      },
    };
  });

export const makeShapeCard: CardMaker = (rng, isHard) =>
  pick(
    rng,
    isHard
      ? [makeCompletionCard, makeDistanceCard, makeDiscardCard]
      : [makeCompletionCard, makeDistanceCard],
  )(rng, isHard);
