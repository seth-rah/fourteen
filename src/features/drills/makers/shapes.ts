import { pick, randomInt, shuffle, type Rng } from '../../../engine/rng';
import {
  bestArrangement,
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
  suitOf,
  TILE_TYPES,
  type TileCode,
  type TileType,
} from '../../../engine/tiles';
import {
  inBothLanguages,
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
  const startsSequence = !isHonor(start) && rankOf(start) <= 7 && rng() < 0.75;
  return startsSequence
    ? [0, 1, 2].map((step) => `${rankOf(start) + step}${suitOf(start)}` as TileType)
    : [start, start, start];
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

/** Easy cards show the blocks apart, hard ones leave finding them to the player. */
const shownHand = (hand: TileType[], isHard: boolean): string =>
  isHard ? notation(hand) : partsOf(bestArrangement(hand)).map(notation).join('|');

/** Seven Pairs and Thirteen Orphans are not made of blocks. */
const isClosestByBlocks = (hand: TileType[]): boolean =>
  bestArrangement(hand).missing === shanten(hand) + 1;

/** Swaps some tiles of a finished hand for random ones. */
function disturbed(rng: Rng, hand: TileType[], swaps: number): TileType[] | null {
  const kept = shuffle(rng, hand).slice(swaps);
  const result = [...kept, ...Array.from({ length: swaps }, () => pick(rng, TILE_TYPES))];
  return fitsTheSet(result) ? result : null;
}

const makeCompletionCard: CardMaker = (rng, isHard) =>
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
    const all = blocks.map(marker).join(' ');
    return {
      question: {
        en: 'Four groups and one pair: which tile completes this hand?',
        de: 'Vier Gruppen und ein Paar: Welcher Stein macht diese Hand fertig?',
      },
      tiles: [shownHand(hand, isHard)],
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
  tryUntilFound((): QuestionCard | null => {
    const wanted = pick(rng, DISTANCES);
    const finished = finishedHand(rng);
    const hand = disturbed(rng, withoutOne(finished, randomInt(rng, finished.length)), wanted - 1);
    if (!hand || shanten(hand) + 1 !== wanted || !isClosestByBlocks(hand)) return null;
    const blocks = partsOf(bestArrangement(hand)).map(marker).join(' ');
    const helpful = marker(usefulTypes(hand, 4).slice(0, 5));
    const others = DISTANCES.filter((distance) => distance !== wanted);
    return {
      question: {
        en: 'A full hand is four groups and one pair. How many tiles are missing at least?',
        de: 'Eine ganze Hand hat vier Gruppen und ein Paar. Wie viele Steine fehlen mindestens?',
      },
      tiles: [shownHand(hand, isHard)],
      options: mapOptions([wanted, others[0]!, others[1]!], (distance) => ({
        label: { en: String(distance), de: String(distance) },
      })),
      why:
        wanted === 1
          ? {
              en: `Your blocks: ${blocks}. It only needs ${helpful}.`,
              de: `Deine Blöcke: ${blocks}. Es fehlt nur noch ${helpful}.`,
            }
          : {
              en: `Your blocks: ${blocks}. Helpful next, for example: ${helpful}`,
              de: `Deine Blöcke: ${blocks}. Als Nächstes hilft zum Beispiel: ${helpful}`,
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
  tryUntilFound((): QuestionCard | null => {
    const hand = disturbed(rng, finishedHand(rng), 2);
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
    return hand && isGoodExercise(hand, isHard) ? { blocks: [...hand].sort(compareCodes) } : null;
  });
