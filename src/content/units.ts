import type { Text } from './types';

export const inHan = (count: number | string): Text => ({ en: `${count} han`, de: `${count} Han` });
export const inFu = (count: number | string): Text => ({ en: `${count} fu`, de: `${count} Fu` });
