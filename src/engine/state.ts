import type { Rules } from './rules';
import type { MeldKind, WinResult } from './score';
import type { Tile, TileType } from './tiles';
import type { Wall, WallScript } from './wall';

export type Seat = number;

export type Action =
  | { type: 'discard'; tileId: number; riichi?: true }
  | { type: 'chi'; tileIds: [number, number] }
  | { type: 'pon'; tileIds: [number, number] }
  | { type: 'kan'; kind: 'ankan' | 'daiminkan' | 'shouminkan'; tileIds: number[] }
  | { type: 'kita' }
  | { type: 'tsumo' }
  | { type: 'ron' }
  | { type: 'kyuushu' }
  | { type: 'pass' };

export interface Meld {
  kind: MeldKind;
  tiles: Tile[];
  calledTileId?: number;
  from?: Seat;
}

export interface RiverTile {
  tile: Tile;
  /** Discarded straight from the draw. */
  tsumogiri: boolean;
  riichi: boolean;
  called: boolean;
  /** Position among all discards of this hand, counted from 0. */
  order: number;
}

export interface RiichiState {
  double: boolean;
  ippatsu: boolean;
  /** False until the declaring discard survives without being ronned. */
  accepted: boolean;
}

export interface PlayerState {
  hand: Tile[];
  drawnId: number | null;
  melds: Meld[];
  river: RiverTile[];
  kita: Tile[];
  riichi: RiichiState | null;
  /** Passed on a winning tile since the last own discard. */
  temporaryFuriten: boolean;
  /** Passed on a winning tile after riichi; lasts until the hand ends. */
  riichiFuriten: boolean;
}

export type ClaimSource = 'discard' | 'shouminkan' | 'kita';

export type AbortReason = 'kyuushu-kyuuhai' | 'four-winds' | 'four-riichi' | 'four-kans';

export interface Win {
  seat: Seat;
  from?: Seat;
  result: WinResult;
}

export type HandOutcome =
  | { type: 'win'; wins: Win[] }
  | { type: 'exhaustive'; tenpai: Seat[] }
  | { type: 'nagashi'; seats: Seat[] }
  | { type: 'abort'; reason: AbortReason };

export interface HandEnd {
  outcome: HandOutcome;
  changes: number[];
  dealerStays: boolean;
}

export interface Standing {
  seat: Seat;
  points: number;
  place: number;
  score: number;
}

export interface ClaimsPhase {
  type: 'claims';
  tile: Tile;
  from: Seat;
  source: ClaimSource;
  options: Record<Seat, Action[]>;
  answers: Record<Seat, Action>;
  /** Seats whose hand shape this tile completes, yaku or not. */
  completes: Seat[];
}

export type Phase =
  | { type: 'turn'; seat: Seat }
  | ClaimsPhase
  | { type: 'handEnd'; end: HandEnd }
  | { type: 'matchEnd'; end: HandEnd; standings: Standing[] };

export interface MatchState {
  rules: Rules;
  seed: number;
  script?: WallScript;
  handIndex: number;
  roundWind: number;
  dealer: Seat;
  honba: number;
  deposits: number;
  points: number[];
  wall: Wall;
  players: PlayerState[];
  /** Any call, kan or kita so far in this hand. */
  interrupted: boolean;
  /** Dora to reveal with the next discard. */
  pendingDora: number;
  drewReplacement: boolean;
  /** After Chi or Pon: types that may not be discarded right away. */
  kuikae: TileType[] | null;
  phase: Phase;
}

/** Why a player may not win although the tile completes their hand. */
export type MissedWinReason = 'no-yaku' | 'furiten';

export type GameEvent =
  | { type: 'deal' }
  | { type: 'draw'; seat: Seat; tile: Tile; replacement: boolean }
  | { type: 'discard'; seat: Seat; tile: Tile; riichi: boolean }
  | { type: 'riichi-accepted'; seat: Seat }
  | { type: 'call'; seat: Seat; meld: Meld }
  | { type: 'kita'; seat: Seat }
  | { type: 'dora-revealed'; tile: Tile }
  | { type: 'missed-win'; seat: Seat; tile: Tile; reason: MissedWinReason }
  | { type: 'hand-end'; end: HandEnd }
  | { type: 'match-end'; standings: Standing[] };

export interface Step {
  state: MatchState;
  events: GameEvent[];
}
