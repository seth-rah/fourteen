import type { Text } from '../../content/types';
import type { Seat } from '../../engine/state';
import type { PlayerCount } from '../../engine/tiles';

/** Where a player sits as seen from the learner. */
export type Position = 'bottom' | 'right' | 'top' | 'left';

const POSITIONS: Record<PlayerCount, Position[]> = {
  4: ['bottom', 'right', 'top', 'left'],
  3: ['bottom', 'right', 'left'],
};

export const positionOf = (seat: Seat, viewer: Seat, players: PlayerCount): Position =>
  POSITIONS[players][(seat - viewer + players) % players]!;

export const positionNames: Record<Position, Text> = {
  bottom: { en: 'You', de: 'Du' },
  right: { en: 'Right', de: 'Rechts' },
  top: { en: 'Across', de: 'Gegenüber' },
  left: { en: 'Left', de: 'Links' },
};

export const WIND_NAMES = ['East', 'South', 'West', 'North'];
