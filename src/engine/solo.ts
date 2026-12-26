import { createRng, shuffle } from './rng';
import { scoreWin, type WinInput, type WinResult } from './score';
import { blockShape, groupShanten, isComplete, usefulTypes } from './shape';
import {
  codeOf,
  compareTiles,
  isTerminalOrHonor,
  parseTiles,
  suitOf,
  tileSet,
  typeOf,
  type Tile,
  type TileCode,
  type TileType,
} from './tiles';

/** One player alone: draw, discard, repeat. No opponents, no calls, and help only towards groups and a pair. */
export interface SoloSetup {
  /** Tiles in the finished hand. */
  size: 5 | 8 | 11 | 14;
  seed: number;
  /** Which tiles can be drawn. */
  draws?: 'pin' | 'pin-and-sou' | 'numbers' | 'simples' | 'no-winds' | 'all';
  /** Starting tiles; missing ones are dealt at random. */
  hand?: string;
  /** The first draws, in order. */
  firstDraws?: string;
  /** Finishing the hand only counts with this yaku. */
  goal?: 'riichi' | 'tanyao' | 'yakuhai';
  /** Riichi may be declared although it is not the goal. */
  riichiAllowed?: boolean;
}

export interface SoloState {
  setup: SoloSetup;
  hand: Tile[];
  drawnId: number;
  river: Tile[];
  wall: Tile[];
  scripted: TileCode[];
  draws: number;
  riichi: boolean;
  /** True right after Riichi was declared. */
  ippatsu: boolean;
}

const WINDS: TileType[] = ['1z', '2z', '3z', '4z'];

const DRAWABLE: Record<NonNullable<SoloSetup['draws']>, (type: TileType) => boolean> = {
  pin: (type) => suitOf(type) === 'p',
  'pin-and-sou': (type) => ['p', 's'].includes(suitOf(type)),
  numbers: (type) => suitOf(type) !== 'z',
  simples: (type) => !isTerminalOrHonor(type),
  'no-winds': (type) => !WINDS.includes(type),
  all: () => true,
};

/** Three blocks of one suit can still be told apart by eye; more become a puzzle. */
const LARGEST_SUIT = 8;
/** A helpful tile comes from a small suit if it can, and may go over the limit by one if it must. */
const LARGEST_HELPED_SUITS = [6, LARGEST_SUIT, 9];

const hasRoomFor = (hand: Tile[], { type }: Tile, largest = LARGEST_SUIT): boolean =>
  suitOf(type) === 'z' ||
  hand.filter((tile) => suitOf(tile.type) === suitOf(type)).length < largest;

const codes = (tiles: Tile[]): TileCode[] => tiles.map(codeOf);

function takeFirst(wall: Tile[], fits: (tile: Tile) => boolean): Tile | undefined {
  const index = wall.findIndex(fits);
  return index < 0 ? undefined : wall.splice(index, 1)[0];
}

const takeType = (wall: Tile[], type: TileType): Tile | undefined =>
  takeFirst(wall, (tile) => tile.type === type);

/** A tile that keeps every suit readable, or any other if there is none. */
const takeReadable = (wall: Tile[], hand: Tile[]): Tile | undefined =>
  takeFirst(wall, (tile) => hasRoomFor(hand, tile)) ?? wall.shift();

function takeHelpful(wall: Tile[], hand: Tile[]): Tile | undefined {
  const helpful = usefulTypes(codes(hand), 4, groupShanten);
  for (const largest of LARGEST_HELPED_SUITS) {
    const isWelcome = (tile: Tile) =>
      helpful.includes(tile.type) && hasRoomFor(hand, tile, largest);
    const tile = takeFirst(wall, isWelcome);
    if (tile) return tile;
  }
  return undefined;
}

function deal(setup: SoloSetup, seed: number): SoloState {
  const plainTiles = tileSet(4).map((tile) => ({ ...tile, red: false }));
  const pool = shuffle(createRng(seed), plainTiles);
  const given = parseTiles(setup.hand ?? '').map((code) => takeType(pool, typeOf(code))!);
  const wall = pool.filter(({ type }) => DRAWABLE[setup.draws ?? 'all'](type));
  const hand = [...given];
  while (hand.length < setup.size - 1) hand.push(takeReadable(wall, hand)!);
  return draw({
    setup,
    hand: hand.sort(compareTiles),
    drawnId: -1,
    river: [],
    wall,
    scripted: parseTiles(setup.firstDraws ?? ''),
    draws: 0,
    riichi: false,
    ippatsu: false,
  });
}

/** A random hand never starts one tile from the win, so there is always something to play. */
export function startSolo(setup: SoloSetup): SoloState {
  let seed = setup.seed;
  let state = deal(setup, seed);
  while (!setup.hand && tilesAway(state) === 0) state = deal(setup, ++seed);
  return state;
}

/** Every second draw helps, so sensible play always gets there. */
function nextTile(state: SoloState, wall: Tile[]): Tile {
  const planned = state.scripted[state.draws];
  const scripted = planned && takeType(wall, typeOf(planned));
  if (scripted) return scripted;
  const helpful = state.draws % 2 === 1 ? takeHelpful(wall, state.hand) : undefined;
  return helpful ?? takeReadable(wall, state.hand)!;
}

/** An empty wall is filled again with the discards, except the last one, which is still on show. */
const refilled = (state: SoloState): SoloState =>
  state.wall.length > 0
    ? state
    : { ...state, wall: state.river.slice(0, -1), river: state.river.slice(-1) };

function draw(before: SoloState): SoloState {
  const state = refilled(before);
  const wall = [...state.wall];
  const tile = nextTile(state, wall);
  return {
    ...state,
    hand: [...state.hand, tile].sort(compareTiles),
    drawnId: tile.id,
    wall,
    draws: state.draws + 1,
  };
}

export const without = (tiles: Tile[], id: number): Tile[] =>
  tiles.filter((tile) => tile.id !== id);

export function discardSolo(state: SoloState, tileId: number, { riichi = false } = {}): SoloState {
  const tile = state.hand.find(({ id }) => id === tileId);
  if (!tile) throw new Error('That tile is not in the hand');
  return draw({
    ...state,
    hand: without(state.hand, tileId),
    river: [...state.river, tile],
    riichi: state.riichi || riichi,
    ippatsu: riichi,
  });
}

export const isFinished = (state: SoloState): boolean => isComplete(codes(state.hand));

export const canDeclareRiichi = (state: SoloState, tileId: number): boolean =>
  (state.setup.riichiAllowed === true || state.setup.goal === 'riichi') &&
  !state.riichi &&
  groupShanten(codes(without(state.hand, tileId))) === 0;

export function soloResult(state: SoloState): WinResult | null {
  const drawn = state.hand.find(({ id }) => id === state.drawnId)!;
  const input: WinInput = {
    concealed: codes(without(state.hand, state.drawnId)),
    melds: [],
    winTile: codeOf(drawn),
    by: 'tsumo',
    players: 4,
    seatWind: 1,
    roundWind: 0,
    doraIndicators: [],
    riichi: state.riichi ? 'riichi' : undefined,
    ippatsu: state.ippatsu,
  };
  return scoreWin(input);
}

const YAKU_OF_GOAL: Record<NonNullable<SoloSetup['goal']>, string[]> = {
  riichi: ['riichi'],
  tanyao: ['tanyao'],
  yakuhai: ['haku', 'hatsu', 'chun', 'seat-wind', 'round-wind'],
};

/** True when the hand is complete and shows the yaku the lesson asks for. */
export function isSoloWon(state: SoloState): boolean {
  if (!isFinished(state)) return false;
  const { goal } = state.setup;
  if (!goal) return true;
  const yaku = soloResult(state)?.reading.yaku ?? [];
  return yaku.some(({ name }) => YAKU_OF_GOAL[goal].includes(name));
}

const distanceAfter = (state: SoloState, tileId: number): number =>
  groupShanten(codes(without(state.hand, tileId)));

const usefulCountAfter = (state: SoloState, tileId: number): number => {
  const rest = without(state.hand, tileId);
  const helpful = usefulTypes(codes(rest), 4, groupShanten);
  return helpful.reduce(
    (sum, type) => sum + 4 - rest.filter((tile) => tile.type === type).length,
    0,
  );
};

const blocksGoal = ({ setup }: SoloState, { type }: Tile): boolean =>
  setup.goal === 'tanyao' && isTerminalOrHonor(type);

const VALUE_TYPES: TileType[] = ['1z', '2z', '5z', '6z', '7z'];

/** A pair or triplet that carries the yaku the lesson asks for. */
export const carriesGoal = ({ setup, hand }: SoloState, { type }: Tile): boolean =>
  setup.goal === 'yakuhai' &&
  VALUE_TYPES.includes(type) &&
  hand.filter((tile) => tile.type === type).length >= 2;

/** The discard that keeps the hand closest to finished, with the most helpful draws left. */
export function bestDiscard(state: SoloState): Tile {
  const distinct = [...new Map(state.hand.map((tile) => [tile.type, tile])).values()].filter(
    (tile) => !carriesGoal(state, tile),
  );
  const inTheWay = distinct.filter((tile) => blocksGoal(state, tile));
  const candidates = inTheWay.length > 0 ? inTheWay : distinct;
  const closest = Math.min(...candidates.map(({ id }) => distanceAfter(state, id)));
  return candidates
    .filter(({ id }) => distanceAfter(state, id) === closest)
    .reduce((best, tile) =>
      usefulCountAfter(state, tile.id) > usefulCountAfter(state, best.id) ? tile : best,
    );
}

/** Tiles still needed to be one tile short of the win, after a sensible discard. */
export const tilesAway = (state: SoloState): number =>
  Math.max(0, distanceAfter(state, bestDiscard(state).id));

export type Setback = 'forgets-riichi' | 'loses-yaku' | 'breaks-block' | 'step-back';

/** Tells what the player would regret about a discard without Riichi, if anything. */
export function setbackOf(state: SoloState, tileId: number): Setback | null {
  const tile = state.hand.find(({ id }) => id === tileId)!;
  if (state.setup.goal === 'riichi' && canDeclareRiichi(state, tileId)) return 'forgets-riichi';
  if (blocksGoal(state, tile)) return null;
  if (carriesGoal(state, tile)) return 'loses-yaku';
  const closest = Math.min(...state.hand.map(({ id }) => distanceAfter(state, id)));
  if (distanceAfter(state, tileId) <= closest) return null;
  return isPartOfBlock(state.hand, tile) ? 'breaks-block' : 'step-back';
}

function isPartOfBlock(hand: Tile[], tile: Tile): boolean {
  const others = without(hand, tile.id);
  return others.some((second, index) =>
    others.slice(index + 1).some((third) => blockShape(codes([tile, second, third])) !== null),
  );
}
