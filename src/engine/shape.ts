import { cal, tilesToHand } from 'mahjong-tile-efficiency';
import {
  compareCodes,
  isHonor,
  rankOf,
  suitOf,
  typeOf,
  typesInPlay,
  type PlayerCount,
  type TileCode,
  type TileType,
} from './tiles';

const COPIES = 4;
const COMPLETE = -1;
const GROUP_SIZE = 3;

/** Like `shanten`, but only for hands of groups and a pair. */
export function groupShanten(concealed: TileCode[]): number {
  // Without an explicit group count the library keeps every hand it has ever seen in memory.
  const groups = Math.floor(concealed.length / GROUP_SIZE);
  return cal.calShantenMenzu(tilesToHand(concealed.map(typeOf)), groups);
}

/** Tiles still needed to reach tenpai: 0 is tenpai, -1 is a complete hand. */
export function shanten(concealed: TileCode[]): number {
  const hand = tilesToHand(concealed.map(typeOf));
  return Math.min(
    groupShanten(concealed),
    cal.calShantenKokushi(hand),
    cal.calShantenChiitoi(hand),
  );
}

export const isComplete = (concealed: TileCode[]): boolean => shanten(concealed) === COMPLETE;

const countOf = (codes: TileCode[], type: TileType): number =>
  codes.filter((code) => typeOf(code) === type).length;

/** Tile types that bring a hand of 3n+1 tiles one step closer to winning. */
export function usefulTypes(
  concealed: TileCode[],
  players: PlayerCount,
  distance = shanten,
): TileType[] {
  const current = distance(concealed);
  return typesInPlay(players).filter(
    (type) => countOf(concealed, type) < COPIES && distance([...concealed, type]) < current,
  );
}

export const isWaitingForATile = (concealed: TileCode[]): boolean => concealed.length % 3 === 1;

/** Tile types that complete the hand. Empty when the hand is not tenpai. */
export const waits = (concealed: TileCode[], players: PlayerCount): TileType[] =>
  isWaitingForATile(concealed) && shanten(concealed) === 0 ? usefulTypes(concealed, players) : [];

export type BlockShape = 'sequence' | 'triplet' | 'pair';

/** Names the finished block these tiles form, if any. */
export function blockShape(codes: TileCode[]): BlockShape | null {
  const types = codes.map(typeOf).sort((a, b) => compareCodes(a, b));
  const [first] = types;
  if (!first) return null;
  if (types.every((type) => type === first)) {
    return types.length === 2 ? 'pair' : types.length === 3 ? 'triplet' : null;
  }
  const isRun =
    types.length === 3 &&
    !isHonor(first) &&
    types.every(
      (type, step) => suitOf(type) === suitOf(first) && rankOf(type) === rankOf(first) + step,
    );
  return isRun ? 'sequence' : null;
}

function splitGroups(codes: TileCode[]): TileCode[][] | null {
  const [first, ...rest] = codes;
  if (!first) return [];
  for (let second = 0; second < rest.length; second++) {
    for (let third = second + 1; third < rest.length; third++) {
      const group = [first, rest[second]!, rest[third]!];
      if (!blockShape(group)) continue;
      const others = splitGroups(rest.filter((_, index) => index !== second && index !== third));
      if (others) return [group, ...others];
    }
  }
  return null;
}

/** Splits a complete hand of any size into its groups and, last, its pair. */
export function splitIntoBlocks(codes: TileCode[]): TileCode[][] | null {
  const sorted = [...codes].sort(compareCodes);
  for (let index = 0; index < sorted.length - 1; index++) {
    const pair = sorted.slice(index, index + 2);
    if (blockShape(pair) !== 'pair') continue;
    const groups = splitGroups([...sorted.slice(0, index), ...sorted.slice(index + 2)]);
    if (groups) return [...groups, pair];
  }
  return null;
}

/** The parts in which to show a complete hand. Seven pairs and Kokushi have no groups. */
export function partsOfCompleteHand(codes: TileCode[]): TileCode[][] {
  const sorted = [...codes].sort(compareCodes);
  const pairs = sorted.flatMap((_, index) =>
    index % 2 === 0 ? [sorted.slice(index, index + 2)] : [],
  );
  const isAllPairs = pairs.every((pair) => blockShape(pair) === 'pair');
  return splitIntoBlocks(codes) ?? (isAllPairs ? pairs : [sorted]);
}
