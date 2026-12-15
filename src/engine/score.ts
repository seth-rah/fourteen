import {
  calculate,
  createGameState,
  createMeld,
  KAMICHA,
  type Direction,
  type HandInterpretation,
  type Meld as ScorerMeld,
} from 'riichi-score';
import { basicPoints, paymentFor, type LimitName, type Payment } from './points';
import {
  doraFor,
  isRedFive,
  NORTH,
  typeOf,
  type PlayerCount,
  type TileCode,
  type TileType,
} from './tiles';

export type MeldKind = 'chi' | 'pon' | 'ankan' | 'daiminkan' | 'shouminkan';

export interface WinInput {
  /** Tiles in hand without the winning tile and without melds. */
  concealed: TileCode[];
  melds: { kind: MeldKind; tiles: TileCode[]; calledIndex?: number }[];
  winTile: TileCode;
  by: 'tsumo' | 'ron';
  players: PlayerCount;
  seatWind: number;
  roundWind: number;
  doraIndicators: TileCode[];
  uraIndicators?: TileCode[];
  riichi?: 'riichi' | 'double';
  ippatsu?: boolean;
  lastTile?: boolean;
  rinshan?: boolean;
  chankan?: boolean;
  /** Won before anyone called and before the winner discarded. */
  firstTurn?: boolean;
  /** North tiles set aside in three-player mahjong. */
  kita?: number;
}

export interface WinResult {
  input: WinInput;
  reading: HandInterpretation;
  han: number;
  fu: number;
  yakuman: number;
  limit: LimitName | null;
  basicPoints: number;
  payment: Payment;
  dora: DoraCount;
}

const DIRECTIONS: Direction[] = ['east', 'south', 'west', 'north'];
const MELD_TYPES = {
  chi: 'run',
  pon: 'triplet',
  ankan: 'ankan',
  daiminkan: 'daiminkan',
  shouminkan: 'shouminkan',
} as const;

const RULESET = {
  doubleYakuman: {
    daisuushii: true,
    kokushi13Wait: true,
    suuankouTanki: true,
    junseiChuuren: true,
  },
};

function toScorerMeld(meld: WinInput['melds'][number], seatWind: Direction): ScorerMeld {
  return createMeld({
    type: MELD_TYPES[meld.kind],
    tiles: meld.tiles.map(typeOf),
    from: meld.kind === 'ankan' ? undefined : KAMICHA[seatWind],
    calledIndex: meld.calledIndex,
  });
}

/**
 * Every valid reading of the hand, with red fives as plain fives. The scorer misses twin sequences
 * and dora that involve a red five, so it never sees one; `countDora` covers all dora instead.
 */
function readingsOf(input: WinInput): HandInterpretation[] {
  const seatWind = DIRECTIONS[input.seatWind]!;
  const byTsumo = input.by === 'tsumo';
  const analysis = calculate({
    closedTiles: input.concealed.map(typeOf),
    openMelds: input.melds.map((meld) => toScorerMeld(meld, seatWind)),
    winningTile: byTsumo
      ? { tile: typeOf(input.winTile), isTsumo: true }
      : { tile: typeOf(input.winTile), from: KAMICHA[seatWind] },
    gameState: createGameState({
      roundWind: DIRECTIONS[input.roundWind],
      seatWind,
      isRiichi: input.riichi === 'riichi',
      isDoubleRiichi: input.riichi === 'double',
      isIppatsu: input.ippatsu,
      isHaitei: byTsumo && input.lastTile,
      isHoutei: !byTsumo && input.lastTile,
      isRinshan: input.rinshan,
      isChankan: input.chankan,
      isTenhou: byTsumo && input.firstTurn && input.seatWind === 0,
      isChiihou: byTsumo && input.firstTurn && input.seatWind !== 0,
      ruleset: RULESET,
    }),
  });
  return analysis.valid ? analysis.handInterpretations : [];
}

export interface DoraCount {
  indicator: number;
  red: number;
  ura: number;
  kita: number;
}

function countDora(input: WinInput): DoraCount {
  const kita = input.kita ?? 0;
  const tiles = winningHandTiles(input);
  const types = [...tiles.map(typeOf), ...new Array<TileType>(kita).fill(NORTH)];
  const pointedAtBy = (indicators: TileCode[] = []) =>
    indicators
      .map((indicator) => doraFor(indicator, input.players))
      .reduce((sum, dora) => sum + types.filter((type) => type === dora).length, 0);
  return {
    indicator: pointedAtBy(input.doraIndicators),
    red: tiles.filter(isRedFive).length,
    ura: input.riichi ? pointedAtBy(input.uraIndicators) : 0,
    kita,
  };
}

const YAKUMAN_PER_LIMIT: Record<string, number> = {
  yakuman: 1,
  'double-yakuman': 2,
  'triple-yakuman': 3,
  'quadruple-yakuman': 4,
};

function valueOf(input: WinInput, reading: HandInterpretation, dora: DoraCount): WinResult {
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  const yakuman = sum(reading.yaku.map(({ limit }) => YAKUMAN_PER_LIMIT[limit ?? ''] ?? 0));
  const han = sum(reading.yaku.map((yaku) => yaku.han)) + sum(Object.values(dora));
  const { basic, limit } = basicPoints(han, reading.fu, yakuman);
  const winner = { by: input.by, dealer: input.seatWind === 0 };
  return {
    input,
    reading,
    han,
    fu: reading.fu,
    yakuman,
    limit,
    basicPoints: basic,
    payment: paymentFor(basic, winner, input.players),
    dora,
  };
}

const byValue = (a: WinResult, b: WinResult): number =>
  b.basicPoints - a.basicPoints || b.han - a.han || b.fu - a.fu;

/** Scores every way to read a complete hand, the most valuable one first. */
export function scoreReadings(input: WinInput): WinResult[] {
  const dora = countDora(input);
  return readingsOf(input)
    .map((reading) => valueOf(input, reading, dora))
    .sort(byValue);
}

/** Scores a complete hand by its most valuable reading, or returns null when it has no yaku. */
export const scoreWin = (input: WinInput): WinResult | null => scoreReadings(input)[0] ?? null;

export const winningHandTiles = (input: WinInput): TileCode[] => [
  ...input.concealed,
  input.winTile,
  ...input.melds.flatMap((meld) => meld.tiles),
];
