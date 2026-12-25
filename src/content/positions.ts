import type { Seat } from '../engine/state';
import type { PlayerCount } from '../engine/tiles';
import type { Text } from './types';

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

/** Names a player at the start of a sentence, where a bare “Right” would be puzzling. */
export const sentenceNames: Record<Position, Text> = {
  bottom: { en: 'You', de: 'Du' },
  right: { en: 'The player on your right', de: 'Der Gegner rechts' },
  top: { en: 'The player across from you', de: 'Der Gegner gegenüber' },
  left: { en: 'The player on your left', de: 'Der Gegner links' },
};
