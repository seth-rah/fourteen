import type { LimitName } from '../engine/points';
import type { Text } from './types';

const same = (name: string): Text => ({ en: name, de: name });

export const limitNames: Record<LimitName, Text> = {
  mangan: same('Mangan'),
  haneman: same('Haneman'),
  baiman: same('Baiman'),
  sanbaiman: same('Sanbaiman'),
  'kazoe-yakuman': same('Kazoe Yakuman'),
  yakuman: same('Yakuman'),
  'double-yakuman': { en: 'Double Yakuman', de: 'Doppelter Yakuman' },
  'multiple-yakuman': { en: 'Multiple Yakuman', de: 'Mehrfacher Yakuman' },
};

export const yakumanName = (count: number): Text =>
  limitNames[count === 1 ? 'yakuman' : count === 2 ? 'double-yakuman' : 'multiple-yakuman'];
