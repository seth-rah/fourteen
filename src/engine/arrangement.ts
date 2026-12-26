import { blockShape, splitIntoBlocks, waits, type BlockShape } from './shape';
import {
  compareCodes,
  isHonor,
  rankOf,
  suitOf,
  typeOf,
  type PlayerCount,
  type TileCode,
  type TileType,
} from './tiles';

export type ShapeKind = BlockShape | 'two-sided' | 'middle' | 'edge';

/** One way to sort a hand into finished and unfinished blocks. */
export interface Arrangement {
  blocks: TileCode[][];
  /** Tiles that belong to no block. */
  loose: TileCode[];
  /** Tiles still needed for a full hand of groups and one pair; 0 is complete. */
  missing: number;
  /** Copies outside the hand that finish one of the unfinished blocks. */
  chances: number;
}

const COPIES = 4;
const GROUP_SIZE = 3;
const PAIR_SIZE = 2;

const sorted = (codes: TileCode[]): TileCode[] => [...codes].sort(compareCodes);

const at = (type: TileType, offset: number): TileType =>
  `${rankOf(type) + offset}${suitOf(type)}` as TileType;

/** Names what these tiles are to a hand, also when one tile is still missing. */
export function shapeKind(codes: TileCode[]): ShapeKind | null {
  const finished = blockShape(codes);
  if (finished || codes.length !== PAIR_SIZE) return finished;
  const [low, high] = sorted(codes).map(typeOf) as [TileType, TileType];
  if (isHonor(low) || suitOf(low) !== suitOf(high)) return null;
  const distance = rankOf(high) - rankOf(low);
  if (distance === 2) return 'middle';
  if (distance !== 1) return null;
  return rankOf(low) === 1 || rankOf(high) === 9 ? 'edge' : 'two-sided';
}

/** Tile types that turn an unfinished block into a group. */
export function finishingTypes(block: TileCode[]): TileType[] {
  const low = typeOf(sorted(block)[0]!);
  switch (shapeKind(block)) {
    case 'pair':
      return [low];
    case 'middle':
      return [at(low, 1)];
    case 'edge':
      return [rankOf(low) === 1 ? at(low, 2) : at(low, -1)];
    case 'two-sided':
      return [at(low, -1), at(low, 2)];
    default:
      return [];
  }
}

const isPair = (block: TileCode[]): boolean => shapeKind(block) === 'pair';

/** Blocks that still have to become a group. The only pair of a hand is finished as it is. */
export function unfinishedBlocks(blocks: TileCode[][]): TileCode[][] {
  const hasSparePair = blocks.filter(isPair).length > 1;
  return blocks.filter((block) => block.length < GROUP_SIZE && (hasSparePair || !isPair(block)));
}

/** Copies of a tile that are not in the hand. */
export const copiesOutside = (type: TileType, hand: TileCode[]): number =>
  COPIES - hand.filter((code) => typeOf(code) === type).length;

/** Types that finish this block and are not all in the hand already. */
export const availableTypes = (block: TileCode[], hand: TileCode[]): TileType[] =>
  finishingTypes(block).filter((type) => copiesOutside(type, hand) > 0);

/** Whether one tile for each unfinished block gives a full hand, whichever fitting tile is taken. */
export function isFinishable({ blocks, loose }: Pick<Arrangement, 'blocks' | 'loose'>): boolean {
  const hand = [...blocks.flat(), ...loose];
  const [block] = unfinishedBlocks(blocks);
  if (!block) return blocks.some(isPair) && blocks.length === Math.ceil(hand.length / GROUP_SIZE);
  const others = blocks.filter((other) => other !== block);
  const types = availableTypes(block, hand);
  return (
    types.length > 0 &&
    types.every((type) => isFinishable({ blocks: [...others, [...block, type]], loose }))
  );
}

/** A tile that completes a hand, and the blocks it then has. */
export interface WinningSplit {
  tile: TileType;
  blocks: TileCode[][];
}

/** Everything that completes a hand of groups and one pair, however its tiles were split before. */
export const winningSplits = (hand: TileCode[], players: PlayerCount): WinningSplit[] =>
  waits(hand, players).flatMap((tile) => {
    const blocks = splitIntoBlocks([...hand, tile]);
    return blocks ? [{ tile, blocks }] : [];
  });

function missingIn(blocks: TileCode[][], handSize: number): number {
  const finished = blocks.filter(({ length }) => length === GROUP_SIZE).length;
  const hasPair = blocks.some(isPair);
  const started = blocks.length - finished - Number(hasPair);
  const open = Math.floor(handSize / GROUP_SIZE) - finished;
  return 2 * open - Math.min(started, open) - Number(hasPair) + 1;
}

function chancesOf(blocks: TileCode[][], hand: TileCode[]): number {
  const types = new Set(unfinishedBlocks(blocks).flatMap(finishingTypes));
  return [...types].reduce((sum, type) => sum + copiesOutside(type, hand), 0);
}

/** Every block, followed by each loose tile on its own. */
export const partsOf = ({ blocks, loose }: Arrangement): TileCode[][] => [
  ...blocks,
  ...loose.map((tile) => [tile]),
];

export function arrangementOf(blocks: TileCode[][], loose: TileCode[]): Arrangement {
  const hand = [...blocks.flat(), ...loose];
  return {
    blocks,
    loose,
    missing: missingIn(blocks, hand.length),
    chances: chancesOf(blocks, hand),
  };
}

/** Takes one tile of each type out of the hand, or gives up when one is not there. */
function takeOut(
  codes: TileCode[],
  types: TileType[],
): { taken: TileCode[]; rest: TileCode[] } | null {
  const rest = [...codes];
  const taken: TileCode[] = [];
  for (const type of types) {
    const index = rest.findIndex((code) => typeOf(code) === type);
    if (index < 0) return null;
    taken.push(...rest.splice(index, 1));
  }
  return { taken, rest };
}

/** Every block that can start with this tile, the largest first. */
function blocksFrom(type: TileType): TileType[][] {
  const same = [
    [type, type, type],
    [type, type],
  ];
  if (isHonor(type)) return same;
  const runs = [
    [0, 1, 2],
    [0, 1],
    [0, 2],
  ].filter((steps) => rankOf(type) + steps.at(-1)! <= 9);
  return [...same, ...runs.map((steps) => steps.map((step) => at(type, step)))];
}

/** The split that is closest to a full hand, with the most chances. Keeps the given blocks. */
export function bestArrangement(codes: TileCode[], fixed: TileCode[][] = []): Arrangement {
  const { rest: free } = takeOut(codes, fixed.flat().map(typeOf))!;
  let best: Arrangement | null = null;

  function compare(blocks: TileCode[][], loose: TileCode[]): void {
    if (best && missingIn(blocks, codes.length) > best.missing) return;
    const found = arrangementOf(blocks, loose);
    const isBetter =
      !best ||
      found.missing < best.missing ||
      found.chances > best.chances ||
      (found.chances === best.chances && found.loose.length < best.loose.length);
    if (isBetter) best = found;
  }

  function split(rest: TileCode[], blocks: TileCode[][], loose: TileCode[]): void {
    const [first] = rest;
    if (!first) {
      compare(blocks, loose);
      return;
    }
    for (const types of blocksFrom(typeOf(first))) {
      const block = takeOut(rest, types);
      if (block) split(block.rest, [...blocks, block.taken], loose);
    }
    split(rest.slice(1), blocks, [...loose, first]);
  }

  split(sorted(free), fixed, []);
  return best!;
}

export const blocksWanted = (handSize: number): number => Math.ceil(handSize / GROUP_SIZE);

/** How the hand splits up around a discard, and whether that tile is loose or part of a spare block. */
export interface DiscardBlocks {
  arrangement: Arrangement;
  spare: TileCode[] | null;
}

/** Shows the hand so that the discard is what the split itself suggests giving away. */
export function blocksAround(hand: TileCode[], discard: TileCode): DiscardBlocks {
  const holdsDiscard = (codes: TileCode[]) =>
    codes.some((code) => typeOf(code) === typeOf(discard));
  const best = bestArrangement(hand);
  if (holdsDiscard(best.loose)) return { arrangement: best, spare: null };
  const spare = unfinishedBlocks(best.blocks).find(holdsDiscard);
  if (spare && best.blocks.length > blocksWanted(hand.length)) return { arrangement: best, spare };
  const { blocks, loose } = bestArrangement(hand.toSpliced(hand.indexOf(discard), 1));
  return { arrangement: arrangementOf(blocks, [...loose, discard]), spare: null };
}
