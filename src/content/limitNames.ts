import type { LimitName } from '../engine/points';

/** Limit names are the same in every language. */
export const limitNames: Record<LimitName, string> = {
  mangan: 'Mangan',
  haneman: 'Haneman',
  baiman: 'Baiman',
  sanbaiman: 'Sanbaiman',
  'kazoe-yakuman': 'Kazoe Yakuman',
  yakuman: 'Yakuman',
  'double-yakuman': 'Double Yakuman',
  'multiple-yakuman': 'Multiple Yakuman',
};

export const yakumanName = (count: number): string =>
  limitNames[count === 1 ? 'yakuman' : count === 2 ? 'double-yakuman' : 'multiple-yakuman'];
