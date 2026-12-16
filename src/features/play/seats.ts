import { t } from '../../app/language.svelte';
import { positionNames, positionOf } from '../../content/positions';
import { ui } from '../../content/ui';
import type { Seat } from '../../engine/state';
import type { PlayerCount } from '../../engine/tiles';

export const WIND_NAMES = ['East', 'South', 'West', 'North'];

/** Says how a hand was won, and for Ron who discarded the tile. */
export function winMethod(from: Seat | undefined, viewer: Seat, players: PlayerCount): string {
  if (from === undefined) return 'Tsumo';
  if (from === viewer) return t(ui.ronOnYou);
  return t(ui.ronOn, { name: t(positionNames[positionOf(from, viewer, players)]) });
}
