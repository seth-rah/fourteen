import { basicPoints, paymentFor, type LimitName, type Payment } from './points';

/** Each payment is the same with three players; only the number of payers differs. */
const PLAYERS = 4;

export interface TableWinner {
  by: 'ron' | 'tsumo';
  dealer: boolean;
}

export const TABLE_HAN = [1, 2, 3, 4] as const;
export const TABLE_FU = [20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 110] as const;

export const LIMIT_ROWS: { name: LimitName; han: number; upTo?: number }[] = [
  { name: 'mangan', han: 5 },
  { name: 'haneman', han: 6, upTo: 7 },
  { name: 'baiman', han: 8, upTo: 10 },
  { name: 'sanbaiman', han: 11, upTo: 12 },
  { name: 'yakuman', han: 13 },
];

/** 20 fu only happens with Pinfu and Tsumo; 25 fu only with Seven Pairs. */
function isPossible(han: number, fu: number, by: TableWinner['by']): boolean {
  if (fu === 20) return by === 'tsumo' && han >= 2;
  if (fu === 25) return han >= (by === 'tsumo' ? 3 : 2);
  return fu < 110 || by === 'ron' || han >= 2;
}

export interface TableCell {
  payment: Payment;
  limit: LimitName | null;
}

export function tableCell(han: number, fu: number, winner: TableWinner): TableCell | null {
  if (!isPossible(han, fu, winner.by)) return null;
  const { basic, limit } = basicPoints(han, fu);
  return { payment: paymentFor(basic, winner, PLAYERS), limit };
}

export const limitPayment = (han: number, winner: TableWinner): Payment =>
  paymentFor(basicPoints(han, 30).basic, winner, PLAYERS);
