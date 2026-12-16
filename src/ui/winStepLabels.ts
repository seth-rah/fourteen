import { limitNames, yakumanName } from '../content/limitNames';
import type { WinResult } from '../engine/score';
import type { WinStep } from '../explain/yakuSteps';

export const stepValue = ({ yakuman, han }: WinStep): string =>
  yakuman > 0 ? yakumanName(yakuman) : `+${han} han`;

/** What the hand adds up to, before it is turned into points. */
export function handValue({ yakuman, han, fu, limit }: WinResult): string {
  if (yakuman > 0) return yakumanName(yakuman);
  const sum = `${han} han + ${fu} fu`;
  return limit ? `${sum} = ${limitNames[limit]}` : sum;
}
