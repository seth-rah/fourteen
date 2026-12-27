import type { PlayerCount } from './tiles';

export type MatchLength = 'east' | 'south';

export interface Rules {
  players: PlayerCount;
  length: MatchLength;
  startPoints: number;
  targetPoints: number;
  placementBonus: number[];
  tenpaiPool: number;
  /** Whether players may use Pon, Chi and Kan. */
  allowsCalls: boolean;
  /** Whether Furiten blocks Ron. */
  enforcesFuriten: boolean;
}

export const RIICHI_COST = 1000;
export const HONBA_PER_PAYER = 100;
export const MIN_LIVE_TILES_FOR_RIICHI = 4;
export const MAX_KANS = 4;

const FOUR_PLAYER = {
  players: 4,
  startPoints: 25_000,
  targetPoints: 30_000,
  placementBonus: [15, 5, -5, -15],
  tenpaiPool: 3000,
} as const;

const THREE_PLAYER = {
  players: 3,
  startPoints: 35_000,
  targetPoints: 40_000,
  placementBonus: [15, 0, -15],
  tenpaiPool: 2000,
} as const;

export function rulesFor(players: PlayerCount, length: MatchLength): Rules {
  const base = players === 4 ? FOUR_PLAYER : THREE_PLAYER;
  return {
    ...base,
    placementBonus: [...base.placementBonus],
    length,
    allowsCalls: true,
    enforcesFuriten: true,
  };
}

/** A game for players who don’t know calls yet. */
export const firstGameRules = (): Rules => ({
  ...rulesFor(4, 'east'),
  allowsCalls: false,
  enforcesFuriten: false,
});

export const isSimplified = ({ allowsCalls, enforcesFuriten }: Rules): boolean =>
  !allowsCalls || !enforcesFuriten;
