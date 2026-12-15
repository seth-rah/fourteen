import { HONBA_PER_PAYER } from './rules';
import type { PlayerCount } from './tiles';

export type LimitName =
  | 'mangan'
  | 'haneman'
  | 'baiman'
  | 'sanbaiman'
  | 'kazoe-yakuman'
  | 'yakuman'
  | 'double-yakuman'
  | 'multiple-yakuman';

const MANGAN = 2000;
const YAKUMAN = 8000;

const HAN_LIMITS: { from: number; basic: number; name: LimitName }[] = [
  { from: 13, basic: YAKUMAN, name: 'kazoe-yakuman' },
  { from: 11, basic: 6000, name: 'sanbaiman' },
  { from: 8, basic: 4000, name: 'baiman' },
  { from: 6, basic: 3000, name: 'haneman' },
  { from: 5, basic: MANGAN, name: 'mangan' },
];

export interface BasicPoints {
  basic: number;
  limit: LimitName | null;
}

export function basicPoints(han: number, fu: number, yakuman = 0): BasicPoints {
  if (yakuman > 0) {
    const names: LimitName[] = ['yakuman', 'double-yakuman'];
    return { basic: YAKUMAN * yakuman, limit: names[yakuman - 1] ?? 'multiple-yakuman' };
  }
  const limit = HAN_LIMITS.find(({ from }) => han >= from);
  if (limit) return { basic: limit.basic, limit: limit.name };
  const basic = fu * 2 ** (2 + han);
  return basic >= MANGAN ? { basic: MANGAN, limit: 'mangan' } : { basic, limit: null };
}

export type Payment =
  | { by: 'ron'; fromDiscarder: number; total: number }
  | { by: 'tsumo'; fromDealer: number; fromOther: number; total: number };

const roundUp = (points: number): number => Math.ceil(points / 100) * 100;

/** What a win is worth before honba and deposits. A dealer win has `fromDealer` 0. */
export function paymentFor(
  basic: number,
  winner: { by: 'ron' | 'tsumo'; dealer: boolean },
  players: PlayerCount,
): Payment {
  if (winner.by === 'ron') {
    const fromDiscarder = roundUp(basic * (winner.dealer ? 6 : 4));
    return { by: 'ron', fromDiscarder, total: fromDiscarder };
  }
  if (winner.dealer) {
    const fromOther = roundUp(basic * 2);
    return { by: 'tsumo', fromDealer: 0, fromOther, total: fromOther * (players - 1) };
  }
  const fromDealer = roundUp(basic * 2);
  const fromOther = roundUp(basic);
  return {
    by: 'tsumo',
    fromDealer,
    fromOther,
    total: fromDealer + fromOther * (players - 2),
  };
}

export interface Settlement {
  payment: Payment;
  winner: number;
  /** Seat that dealt in; absent for a self-drawn win. */
  discarder?: number;
  dealer: number;
  honba: number;
  players: PlayerCount;
}

/** Point changes per seat, honba included and deposits excluded. */
export function settle(settlement: Settlement): number[] {
  const { payment, winner, discarder, dealer, honba, players } = settlement;
  const bonus = honba * HONBA_PER_PAYER;
  const changes = new Array<number>(players).fill(0);
  const pay = (seat: number, amount: number) => {
    changes[seat]! -= amount;
    changes[winner]! += amount;
  };

  if (payment.by === 'ron') {
    pay(discarder!, payment.fromDiscarder + bonus * (players - 1));
    return changes;
  }
  for (let seat = 0; seat < players; seat++) {
    if (seat === winner) continue;
    pay(seat, (seat === dealer ? payment.fromDealer : payment.fromOther) + bonus);
  }
  return changes;
}
