import type { TermId } from '../content/terms';
import { isClosed, meetsRiichiConditions } from '../engine/legal';
import { scoreWin } from '../engine/score';
import {
  codeOf,
  compareTiles,
  isHonor,
  isTerminal,
  isTerminalOrHonor,
  sequenceFrom,
  startsSequence,
  suitOf,
  TILE_TYPES,
  type Tile,
  type TileType,
} from '../engine/tiles';
import type { PlayerView } from '../engine/view';
import { yakuIn } from '../explain/explainWin';
import {
  discardOptions,
  isSimple,
  isValueType,
  shantenOf,
  unseenTiles,
  waitsAfter,
  withoutTile,
  type TileCounts,
  type UsefulTile,
} from './analysis';
import { discardableTiles } from './bots';

export interface ReadyWait extends UsefulTile {
  /** What a Ron on this tile would count without Riichi. Empty means it would be no win. */
  yaku: TermId[];
}

export interface Readiness {
  waits: ReadyWait[];
  isFuriten: boolean;
}

export interface ReadyDiscard extends Readiness {
  tile: Tile;
}

const ownPlayer = (view: PlayerView) => view.players[view.seat]!;

export const hasOpenHand = (view: PlayerView): boolean => !isClosed(ownPlayer(view));

/** Whether Riichi can be declared now or on a later turn. */
export const canStillRiichi = (view: PlayerView): boolean => {
  const { melds, points, riichi } = ownPlayer(view);
  return !riichi && meetsRiichiConditions({ melds, points, liveTilesLeft: view.liveTilesLeft });
};

function yakuOn(view: PlayerView, hand: Tile[], winTile: TileType): TermId[] {
  const { melds, seatWind, riichi, kita } = ownPlayer(view);
  const result = scoreWin({
    concealed: hand.map(codeOf),
    melds: melds.map(({ kind, tiles }) => ({ kind, tiles: tiles.map(codeOf) })),
    winTile,
    by: 'ron',
    players: view.playerCount,
    seatWind,
    roundWind: view.roundWind,
    doraIndicators: view.doraIndicators,
    riichi: riichi ? 'riichi' : undefined,
    kita,
  });
  return result ? yakuIn(result) : [];
}

/** Whether a hand that is already complete has a yaku, whichever of its tiles came last. */
export const hasYakuWhenComplete = (view: PlayerView): boolean =>
  view.hand.some(({ id, type }) => yakuOn(view, withoutTile(view.hand, id), type).length > 0);

/** What the hand waits for after this discard, or right now when there is none. */
export function readyNow(view: PlayerView, discardId: number | null): Readiness | null {
  const { waits, isFuriten } = waitsAfter(view, discardId);
  if (waits.length === 0) return null;
  const hand = withoutTile(view.hand, discardId ?? view.drawnId);
  return {
    waits: waits.map((wait) => ({ ...wait, yaku: yakuOn(view, hand, wait.type) })),
    isFuriten,
  };
}

/** Every kind of discard after which only one tile is missing, in the order of the hand. */
export function readyDiscards(view: PlayerView): ReadyDiscard[] {
  if (shantenOf(view.hand) > 0) return [];
  return discardOptions(view, discardableTiles(view))
    .filter(({ shanten }) => shanten === 0)
    .flatMap(({ tile }) => {
      const ready = readyNow(view, tile.id);
      return ready ? [{ tile, ...ready }] : [];
    })
    .sort((a, b) => compareTiles(a.tile, b.tile));
}

/** A yaku an open hand can still get, and how many tiles it is away from it. */
export interface YakuGoal {
  id: TermId;
  missing: number;
}

interface OpenHand {
  hand: Tile[];
  /** The called groups, a quad as three tiles. */
  called: TileType[][];
  unseen: TileCounts;
}

const MOST_GOALS = 3;
const FAR = 3;
const GROUPS = 4;
const GROUP_SIZE = 3;
const SUITS = ['m', 'p', 's'] as const;

const tripletOf = (type: TileType): TileType[] => [type, type, type];
const TRIPLETS = TILE_TYPES.map(tripletOf);
const SEQUENCES = TILE_TYPES.filter(startsSequence).map(sequenceFrom);

const countOf = (types: TileType[], type: TileType): number =>
  types.filter((other) => other === type).length;

const typesIn = (tiles: Tile[]): TileType[] => tiles.map(({ type }) => type);

/** The smallest number of missing tiles, or null when no way is left. */
const nearest = (ways: (number | null)[]): number | null => {
  const possible = ways.filter((missing) => missing !== null);
  return possible.length > 0 ? Math.min(...possible) : null;
};

/** How many tiles have to be swapped so that only fitting ones remain. */
function strangers({ hand }: OpenHand, fits: (type: TileType) => boolean): number {
  const count = typesIn(hand).filter((type) => !fits(type)).length;
  const isBeforeDiscard = hand.length % 3 === 2;
  return Math.max(0, count - Number(isBeforeDiscard));
}

/** Tiles still missing for these groups, or null when too few copies are left. */
function lackingFor(groups: TileType[][], { hand, unseen }: OpenHand): number | null {
  const held = typesIn(hand);
  let missing = 0;
  for (const [type, { length }] of Map.groupBy(groups.flat(), (type) => type)) {
    const lacking = Math.max(0, length - countOf(held, type));
    if (lacking > (unseen.get(type) ?? 0)) return null;
    missing += lacking;
  }
  return missing;
}

/** How far these groups are away, or null when the called ones leave no room for them. */
function toGroups(open: OpenHand, wanted: TileType[][]): number | null {
  const remaining = wanted.map((group) => group.join());
  const strays = open.called.filter((group) => {
    const index = remaining.indexOf(group.join());
    if (index >= 0) remaining.splice(index, 1);
    return index < 0;
  });
  if (strays.length > GROUPS - wanted.length) return null;
  return lackingFor(
    remaining.map((group) => wanted.find((candidate) => candidate.join() === group)!),
    open,
  );
}

/** How far a full hand is away in which every group and the pair look like this. */
function toHandOf(open: OpenHand, fits: (tiles: TileType[]) => boolean): number | null {
  if (!open.called.every(fits)) return null;
  const groups = [...SEQUENCES, ...TRIPLETS].filter(fits);
  const pairs = TILE_TYPES.map((type) => [type, type]).filter(fits);
  const toCollect = GROUPS - open.called.length;
  let best: number | null = null;

  function collect(chosen: TileType[][], from: number): void {
    const missing = lackingFor(chosen, open);
    if (missing === null || missing > FAR) return;
    if (chosen.length === toCollect) {
      best = nearest([best, ...pairs.map((pair) => lackingFor([...chosen, pair], open))]);
      return;
    }
    groups.slice(from).forEach((group, offset) => collect([...chosen, group], from + offset));
  }
  collect([], 0);
  return best;
}

/** Needs a pair to start with; a lone value tile is too little to count on. */
const toYakuhai = (view: PlayerView, open: OpenHand): number | null =>
  nearest(
    TILE_TYPES.filter((type) => isValueType(type, { view }))
      .map((type) => toGroups(open, [tripletOf(type)]))
      .filter((missing) => missing !== null && missing <= 1),
  );

const toTanyao = (open: OpenHand): number | null =>
  open.called.flat().every(isSimple) ? strangers(open, isSimple) : null;

function toOneSuit(open: OpenHand, withHonors: boolean): number | null {
  const fitsSuit = (suit: string) => (type: TileType) =>
    suitOf(type) === suit || (withHonors && isHonor(type));
  return nearest(
    SUITS.map((suit) =>
      open.called.flat().every(fitsSuit(suit)) ? strangers(open, fitsSuit(suit)) : null,
    ),
  );
}

const toToitoi = (open: OpenHand): number | null =>
  toHandOf(open, (tiles) => new Set(tiles).size === 1);

const toChanta = (open: OpenHand): number | null =>
  toHandOf(open, (tiles) => tiles.some(isTerminalOrHonor));

const toJunchan = (open: OpenHand): number | null =>
  toHandOf(open, (tiles) => tiles.some(isTerminal));

const inEverySuit = (rank: number): TileType[] => SUITS.map((suit) => `${rank}${suit}` as TileType);

const toSanshoku = (open: OpenHand): number | null =>
  nearest([1, 2, 3, 4, 5, 6, 7].map((rank) => toGroups(open, inEverySuit(rank).map(sequenceFrom))));

const toSanshokuDoukou = (open: OpenHand): number | null =>
  nearest(
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map((rank) => toGroups(open, inEverySuit(rank).map(tripletOf))),
  );

const toIttsuu = (open: OpenHand): number | null =>
  nearest(
    SUITS.map((suit) =>
      toGroups(
        open,
        [1, 4, 7].map((rank) => sequenceFrom(`${rank}${suit}` as TileType)),
      ),
    ),
  );

/** The yaku an open hand can still reach after this discard, the nearest first. */
export function reachableYaku(view: PlayerView, discardId: number | null): YakuGoal[] {
  const open: OpenHand = {
    hand: withoutTile(view.hand, discardId),
    called: ownPlayer(view).melds.map(({ tiles }) =>
      typesIn([...tiles].sort(compareTiles)).slice(0, GROUP_SIZE),
    ),
    unseen: unseenTiles(view),
  };
  const distances: [TermId, number | null][] = [
    ['yakuhai', toYakuhai(view, open)],
    ['tanyao', toTanyao(open)],
    ['honitsu', toOneSuit(open, true)],
    ['chinitsu', toOneSuit(open, false)],
    ['toitoi', toToitoi(open)],
    ['sanshoku', toSanshoku(open)],
    ['ittsuu', toIttsuu(open)],
    ['chanta', toChanta(open)],
    ['junchan', toJunchan(open)],
    ['sanshoku-doukou', toSanshokuDoukou(open)],
  ];
  return distances
    .flatMap(([id, missing]) => (missing !== null && missing <= FAR ? [{ id, missing }] : []))
    .sort((a, b) => a.missing - b.missing)
    .slice(0, MOST_GOALS);
}
