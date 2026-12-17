import { t } from '../app/language.svelte';
import { limitNames, yakumanName } from '../content/limitNames';
import { inFu, inHan } from '../content/units';
import type { WinResult } from '../engine/score';
import type { WinStep } from '../explain/yakuSteps';

export const stepValue = ({ yakuman, han }: WinStep): string =>
  yakuman > 0 ? t(yakumanName(yakuman)) : t(inHan(`+${han}`));

/** What the hand adds up to, before it is turned into points. */
export function handValue({ yakuman, han, fu, limit }: WinResult): string {
  if (yakuman > 0) return t(yakumanName(yakuman));
  const sum = `${t(inHan(han))} + ${t(inFu(fu))}`;
  return limit ? `${sum} = ${t(limitNames[limit])}` : sum;
}
