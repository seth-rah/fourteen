import { shanten, usefulTypes, waits as winningTypes } from '../engine/shape';
import type { RiverTile } from '../engine/state';
import {
  codeOf,
  doraFor,
  isHonor,
  isRedFive,
  isTerminalOrHonor,
  NORTH,
  rankOf,
  suitOf,
  typeOf,
  typesInPlay,
  type Tile,
  type TileCode,
  type TileType,
} from '../engine/tiles';
import type { PlayerView, PublicPlayer } from '../engine/view';

const COPIES = 4;

export type TileCounts = ReadonlyMap<TileType, number>;

/** Every tile that lies open for all to see; a claimed discard counts once, as part of the meld. */
const typesOnTable = (view: PlayerView): TileType[] => [
  ...view.doraIndicators.map(typeOf),
  ...view.players.flatMap(({ melds, river, kita }) => [
    ...melds.flatMap(({ tiles }) => tiles.map(({ type }) => type)),
    ...river.filter(({ called }) => !called).map(({ tile }) => tile.type),
    ...Array<TileType>(kita).fill(NORTH),
  ]),
];

export const copiesOnTable = (view: PlayerView, type: TileType): number =>
  typesOnTable(view).filter((other) => other === type).length;

/** How many copies of each type could still turn up, judged by everything this player can see. */
export function unseenTiles(view: PlayerView): TileCounts {
  const seen = [...view.hand.map(({ type }) => type), ...typesOnTable(view)];
  return new Map(
    typesInPlay(view.playerCount).map((type) => [
      type,
      Math.max(0, COPIES - seen.filter((other) => other === type).length),
    ]),
  );
}

export interface UsefulTile {
  type: TileType;
  left: number;
}

export interface DiscardOption {
  tile: Tile;
  shanten: number;
  /** Tiles that would bring the remaining hand closer, with the copies left. */
  useful: UsefulTile[];
  usefulCount: number;
}

export const withoutTile = (hand: Tile[], id: number | null): Tile[] =>
  hand.filter((tile) => tile.id !== id);

export const shantenOf = (hand: Tile[]): number => shanten(hand.map(codeOf));

function usefulFor(hand: Tile[], view: PlayerView, unseen: TileCounts): UsefulTile[] {
  return usefulTypes(hand.map(codeOf), view.playerCount)
    .map((type) => ({ type, left: unseen.get(type) ?? 0 }))
    .filter(({ left }) => left > 0);
}

export interface Waits {
  /** Every tile that would win, also those with no copy left. */
  waits: UsefulTile[];
  /** A winning tile lies in the own discards, so Ron is impossible. */
  isFuriten: boolean;
}

/** What the hand waits for after this discard, or right now when there is none. */
export function waitsAfter(view: PlayerView, discardId: number | null): Waits {
  const rest = withoutTile(view.hand, discardId ?? view.drawnId);
  const unseen = unseenTiles(view);
  const waits = winningTypes(rest.map(codeOf), view.playerCount).map((type) => ({
    type,
    left: unseen.get(type) ?? 0,
  }));
  const discarded = [
    ...view.players[view.seat]!.river.map(({ tile }) => tile.type),
    ...view.hand.filter(({ id }) => id === discardId).map(({ type }) => type),
  ];
  const isLocked = view.furiten && (discardId === null || view.players[view.seat]!.riichi);
  return { waits, isFuriten: isLocked || waits.some(({ type }) => discarded.includes(type)) };
}

export const totalLeft = (useful: UsefulTile[]): number =>
  useful.reduce((sum, { left }) => sum + left, 0);

/** One representative per kind of tile, plain fives before red ones. */
function distinctTiles(tiles: Tile[]): Tile[] {
  const plainFirst = [...tiles].sort((a, b) => Number(a.red) - Number(b.red));
  return [...Map.groupBy(plainFirst, ({ type }) => type).values()].map(([first]) => first!);
}

/** Every sensible discard, the ones that keep the hand closest to winning first. */
export function discardOptions(view: PlayerView, allowed: Tile[] = view.hand): DiscardOption[] {
  const unseen = unseenTiles(view);
  return distinctTiles(allowed)
    .map((tile) => {
      const rest = withoutTile(view.hand, tile.id);
      const useful = usefulFor(rest, view, unseen);
      return { tile, shanten: shantenOf(rest), useful, usefulCount: totalLeft(useful) };
    })
    .sort((a, b) => a.shanten - b.shanten || b.usefulCount - a.usefulCount);
}

export const isValueType = (type: TileType, { view }: { view: PlayerView }): boolean => {
  if (!isHonor(type)) return false;
  const rank = rankOf(type);
  if (rank > 4) return true;
  if (view.playerCount === 3 && type === NORTH) return false;
  return rank === view.roundWind + 1 || rank === view.players[view.seat]!.seatWind + 1;
};

export const doraTypes = (view: PlayerView): TileType[] =>
  view.doraIndicators.map((indicator) => doraFor(indicator, view.playerCount));

/** Worth an extra han: a dora or a red five. */
export const isDora = (tile: TileCode, view: PlayerView): boolean =>
  isRedFive(tile) || doraTypes(view).includes(typeOf(tile));

export const doraCount = (tiles: Tile[], view: PlayerView): number => {
  const doras = doraTypes(view);
  return tiles.reduce(
    (sum, tile) => sum + Number(tile.red) + doras.filter((type) => type === tile.type).length,
    0,
  );
};

export type Safety =
  | 'genbutsu'
  | 'no-chance'
  | 'used-up-honor'
  | 'nakasuji'
  | 'suji'
  | 'one-chance'
  | 'live-honor'
  | 'unknown';

export interface Danger {
  safety: Safety;
  /** Rough chance in percent of dealing into a tenpai hand. */
  percent: number;
}

const passedAfterRiichi = (view: PlayerView, opponent: PublicPlayer): RiverTile[] => {
  const declared = opponent.river.find(({ riichi }) => riichi);
  if (!declared) return [];
  return view.players.flatMap(({ river }) => river.filter(({ order }) => order > declared.order));
};

/** Types this opponent cannot win on by Ron. */
const genbutsuOf = (view: PlayerView, opponent: PublicPlayer): Set<TileType> =>
  new Set([...opponent.river, ...passedAfterRiichi(view, opponent)].map(({ tile }) => tile.type));

const typeAt = (rank: number, suit: string): TileType => `${rank}${suit}` as TileType;

const sujiPartners = (type: TileType): TileType[] =>
  [rankOf(type) - 3, rankOf(type) + 3]
    .filter((rank) => rank >= 1 && rank <= 9)
    .map((rank) => typeAt(rank, suitOf(type)));

/** For each two-sided shape that waits on this tile, the copies left of its scarcest part. */
function twoSidedChances(type: TileType, unseen: TileCounts): number[] {
  const rank = rankOf(type);
  const shapes = [
    [rank - 2, rank - 1],
    [rank + 1, rank + 2],
  ].filter(([low, high]) => low! >= 2 && high! <= 8);
  return shapes.map((ranks) =>
    Math.min(...ranks.map((value) => unseen.get(typeAt(value, suitOf(type))) ?? 0)),
  );
}

const LIVE_HONOR_PERCENT = [0, 1, 3, 6, 8];
const UNKNOWN_PERCENT = [0, 5, 8, 9, 12, 13, 12, 9, 8, 5];
const SUJI_PERCENT = [0, 2, 4, 5, 6, 6, 6, 5, 4, 2];
const DORA_FACTOR = 1.5;

function dangerWithoutDora(
  type: TileType,
  view: PlayerView,
  opponent: PublicPlayer,
  unseen: TileCounts,
): Danger {
  const safe = genbutsuOf(view, opponent);
  if (safe.has(type)) return { safety: 'genbutsu', percent: 0 };
  if (isHonor(type)) {
    const left = unseen.get(type) ?? 0;
    const safety = left <= 1 ? 'used-up-honor' : 'live-honor';
    return { safety, percent: LIVE_HONOR_PERCENT[left]! };
  }
  const rank = rankOf(type);
  const chances = twoSidedChances(type, unseen);
  if (chances.every((left) => left === 0)) return { safety: 'no-chance', percent: 2 };

  const partners = sujiPartners(type);
  const covered = partners.filter((partner) => safe.has(partner)).length;
  if (covered === partners.length) {
    const safety = partners.length === 2 ? 'nakasuji' : 'suji';
    return { safety, percent: SUJI_PERCENT[rank]! };
  }
  if (chances.every((left) => left <= 1)) return { safety: 'one-chance', percent: 5 };
  const halfCovered = covered > 0 ? 0.75 : 1;
  return { safety: 'unknown', percent: UNKNOWN_PERCENT[rank]! * halfCovered };
}

export function dangerOf(
  type: TileType,
  view: PlayerView,
  opponent: PublicPlayer,
  unseen: TileCounts = unseenTiles(view),
): Danger {
  const danger = dangerWithoutDora(type, view, opponent, unseen);
  const factor = doraTypes(view).includes(type) ? DORA_FACTOR : 1;
  return { ...danger, percent: danger.percent * factor };
}

export interface Threat {
  opponent: PublicPlayer;
  /** How likely this player is tenpai, from 0 to 1. */
  weight: number;
}

const LATE_TURN = 12;

export function threatsIn(view: PlayerView): Threat[] {
  const weightOf = ({ riichi, melds, river }: PublicPlayer): number => {
    if (riichi) return 1;
    const openMelds = melds.filter(({ kind }) => kind !== 'ankan').length;
    if (openMelds >= 3) return 0.6;
    return openMelds === 2 && river.length >= LATE_TURN ? 0.4 : 0;
  };
  return view.players
    .filter(({ seat }) => seat !== view.seat)
    .map((opponent) => ({ opponent, weight: weightOf(opponent) }))
    .filter(({ weight }) => weight > 0);
}

export const isSimple = (type: TileType): boolean => !isTerminalOrHonor(type);
