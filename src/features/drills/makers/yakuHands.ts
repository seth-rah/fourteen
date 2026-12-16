import type { TermId } from '../../../content/terms';
import { pick, randomInt, shuffle, type Rng } from '../../../engine/rng';
import { scoreWin, type MeldKind, type WinInput, type WinResult } from '../../../engine/score';
import {
  compareCodes,
  isHonor,
  isTerminal,
  isTerminalOrHonor,
  parseTiles,
  sequenceFrom,
  startsSequence,
  suitOf,
  TILE_TYPES,
  typeOf,
  type TileType,
} from '../../../engine/tiles';
import { explainWin } from '../../../explain/explainWin';
import { tryUntilFound } from '../card';

/** How to build a hand that has one certain yaku. What is left open is filled at random. */
interface Recipe {
  groups?: TileType[][];
  pair?: TileType;
  /** What every group and the pair must look like. */
  fits?: (tiles: TileType[]) => boolean;
  /** How many of the random groups are sequences, from 0 to 1. */
  sequences?: number;
  isClosed?: boolean;
  by?: WinInput['by'];
  /** A hand that is not made of four groups and a pair. */
  hand?: TileType[];
}

export interface YakuHand {
  result: WinResult;
  /** The yaku it has besides the wanted one. */
  others: TermId[];
  /** Whether the wanted yaku is worth more than each of them. */
  isWorthMore: boolean;
}

const GROUPS = 4;
const PAIRS = 7;
const COPIES = 4;
const USUAL_SEQUENCES = 0.6;
const OPEN_HANDS = 0.4;
const CALLED_GROUPS = 0.6;
const OPEN_QUADS: MeldKind[] = ['daiminkan', 'shouminkan'];
const SUITS = ['m', 'p', 's'] as const;
const ORPHANS = TILE_TYPES.filter(isTerminalOrHonor);
const GREEN = parseTiles('234686s6z').map(typeOf);
const NINE_GATES = [1, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 9];

const copies = (type: TileType, count: number): TileType[] => Array(count).fill(type);
const triplet = (type: TileType): TileType[] => copies(type, 3);

const SEQUENCES = TILE_TYPES.filter(startsSequence).map(sequenceFrom);
const TRIPLETS = TILE_TYPES.map(triplet);

const sequenceOf = (rng: Rng): TileType[] => pick(rng, SEQUENCES);
const inEverySuit = (rank: number): TileType[] => SUITS.map((suit) => `${rank}${suit}` as TileType);
const honors = (ranks: number[]): TileType[] => ranks.map((rank) => `${rank}z` as TileType);
const someOf = (rng: Rng, types: readonly TileType[], count: number): TileType[] =>
  shuffle(rng, types).slice(0, count);

const all =
  (allows: (type: TileType) => boolean) =>
  (tiles: TileType[]): boolean =>
    tiles.every(allows);
const some =
  (allows: (type: TileType) => boolean) =>
  (tiles: TileType[]): boolean =>
    tiles.some(allows);

const twinSequences = (rng: Rng, count: number): TileType[][] =>
  Array.from({ length: count }, () => sequenceOf(rng)).flatMap((run) => [run, run]);

function onlySuit(rng: Rng, withHonors: boolean): Recipe {
  const suit = pick(rng, SUITS);
  return { fits: all((type) => suitOf(type) === suit || (withHonors && isHonor(type))) };
}

function nineGates(rng: Rng): Recipe {
  const suit = pick(rng, SUITS);
  const ranks = [...NINE_GATES, randomInt(rng, 9) + 1];
  return { hand: ranks.map((rank) => `${rank}${suit}` as TileType) };
}

const orphans = (rng: Rng): Recipe => ({ hand: [...ORPHANS, pick(rng, ORPHANS)] });

function littleDragons(rng: Rng): Recipe {
  const [pair, ...dragons] = shuffle(rng, honors([5, 6, 7]));
  return { groups: dragons.map(triplet), pair };
}

function littleWinds(rng: Rng): Recipe {
  const [pair, ...winds] = shuffle(rng, honors([1, 2, 3, 4]));
  return { groups: winds.map(triplet), pair };
}

const quads = (rng: Rng, count: number): TileType[][] =>
  someOf(rng, TILE_TYPES, count).map((type) => copies(type, 4));

const RECIPES = {
  pinfu: () => ({ sequences: 1, isClosed: true }),
  tanyao: () => ({ fits: all((type) => !isTerminalOrHonor(type)) }),
  yakuhai: (rng) => ({ groups: [triplet(pick(rng, honors([5, 6, 7])))] }),
  iipeikou: (rng) => ({ groups: twinSequences(rng, 1), isClosed: true }),
  sanshoku: (rng) => ({ groups: inEverySuit(randomInt(rng, 7) + 1).map(sequenceFrom) }),
  'sanshoku-doukou': (rng) => ({ groups: inEverySuit(randomInt(rng, 9) + 1).map(triplet) }),
  ittsuu: (rng) => {
    const suit = pick(rng, SUITS);
    return { groups: [1, 4, 7].map((rank) => sequenceFrom(`${rank}${suit}` as TileType)) };
  },
  chanta: () => ({ fits: some(isTerminalOrHonor) }),
  toitoi: () => ({ sequences: 0 }),
  sanankou: (rng) => ({ groups: someOf(rng, TILE_TYPES, 3).map(triplet), sequences: 1 }),
  sankantsu: (rng) => ({ groups: quads(rng, 3) }),
  shousangen: littleDragons,
  honroutou: () => ({ fits: all(isTerminalOrHonor), sequences: 0 }),
  chiitoitsu: (rng) => ({
    hand: someOf(rng, TILE_TYPES, PAIRS).flatMap((type) => copies(type, 2)),
  }),
  honitsu: (rng) => onlySuit(rng, true),
  junchan: () => ({ fits: some(isTerminal) }),
  ryanpeikou: (rng) => ({ groups: twinSequences(rng, 2), isClosed: true }),
  chinitsu: (rng) => onlySuit(rng, false),
  kokushi: orphans,
  suuankou: () => ({ sequences: 0, isClosed: true, by: 'tsumo' }),
  daisangen: () => ({ groups: honors([5, 6, 7]).map(triplet) }),
  shousuushii: littleWinds,
  tsuuiisou: () => ({ fits: all(isHonor), sequences: 0 }),
  chinroutou: () => ({ fits: all(isTerminal), sequences: 0 }),
  ryuuiisou: () => ({ fits: all((type) => GREEN.includes(type)) }),
  chuuren: nineGates,
  suukantsu: (rng) => ({ groups: quads(rng, 4) }),
  'kokushi-13': orphans,
  'suuankou-tanki': () => ({ sequences: 0, isClosed: true }),
  'junsei-chuuren': nineGates,
  daisuushii: () => ({ groups: honors([1, 2, 3, 4]).map(triplet) }),
} satisfies Partial<Record<TermId, (rng: Rng) => Recipe>>;

export type HandYaku = keyof typeof RECIPES;

/** Every yaku that depends on the tiles alone, not on how the hand was won. */
export const handYaku = Object.keys(RECIPES) as HandYaku[];

const isSequence = ([first, second]: TileType[]): boolean => first !== second;

function randomGroup(rng: Rng, { fits = () => true, sequences = USUAL_SEQUENCES }: Recipe) {
  const fittingSequences = SEQUENCES.filter(fits);
  const isSequenceWanted = fittingSequences.length > 0 && rng() < sequences;
  return pick(rng, isSequenceWanted ? fittingSequences : TRIPLETS.filter(fits));
}

function randomPair(rng: Rng, { pair, fits = () => true }: Recipe): TileType[] {
  return copies(
    pair ??
      pick(
        rng,
        TILE_TYPES.filter((type) => fits([type])),
      ),
    2,
  );
}

function meldOf(tiles: TileType[], isCalled: boolean, rng: Rng): WinInput['melds'][number] {
  const openKind = isSequence(tiles) ? 'chi' : 'pon';
  const quadKind = isCalled ? pick(rng, OPEN_QUADS) : 'ankan';
  return { kind: tiles.length === COPIES ? quadKind : openKind, tiles, calledIndex: 0 };
}

function dealt(rng: Rng, recipe: Recipe): WinInput | null {
  const concealed: TileType[] = [...(recipe.hand ?? [])];
  const melds: WinInput['melds'] = [];
  if (!recipe.hand) {
    const isOpen = !recipe.isClosed && rng() < OPEN_HANDS;
    const groups = [...(recipe.groups ?? [])];
    while (groups.length < GROUPS) groups.push(randomGroup(rng, recipe));
    for (const group of groups) {
      const isCalled = isOpen && rng() < CALLED_GROUPS;
      if (isCalled || group.length === COPIES) melds.push(meldOf(group, isCalled, rng));
      else concealed.push(...group);
    }
    concealed.push(...randomPair(rng, recipe));
  }
  const used = [...concealed, ...melds.flatMap(({ tiles }) => tiles)];
  if ([...Map.groupBy(used, (type) => type).values()].some(({ length }) => length > COPIES)) {
    return null;
  }
  const [winTile] = concealed.splice(randomInt(rng, concealed.length), 1);
  return {
    concealed: concealed.sort(compareCodes),
    melds,
    winTile: winTile!,
    by: recipe.by ?? 'ron',
    players: 4,
    seatWind: randomInt(rng, 4),
    roundWind: randomInt(rng, 2),
    doraIndicators: [],
  };
}

const YAKUMAN_HAN = 100;

/** Deals a hand in which no yaku is worth more than the wanted one. */
export const dealHandWith = (rng: Rng, wanted: HandYaku, mostYaku: number): YakuHand =>
  tryUntilFound(() => {
    const input = dealt(rng, RECIPES[wanted](rng));
    const result = input && scoreWin(input);
    if (!result) return null;
    const worth = new Map(
      explainWin(result)
        .steps.filter(({ isYaku }) => isYaku)
        .map(({ term, han, yakuman }) => [term, yakuman * YAKUMAN_HAN + han]),
    );
    const own = worth.get(wanted);
    worth.delete(wanted);
    const others = [...worth.values()];
    if (own === undefined || others.length >= mostYaku || others.some((han) => han > own)) {
      return null;
    }
    return {
      result,
      others: [...worth.keys()],
      isWorthMore: others.length > 0 && others.every((han) => han < own),
    };
  });
