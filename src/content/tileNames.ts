import { isRedFive, type TileCode, type TileKind } from '../engine/tiles';
import type { Text } from './types';

const same = (text: string): Text => ({ en: text, de: text });

export const tileKindNames: Record<TileKind, Text> = {
  man: same('Man'),
  pin: same('Pin'),
  sou: same('Sou'),
  winds: { en: 'Winds', de: 'Winde' },
  dragons: { en: 'Dragons', de: 'Drachen' },
};

export const windNames: Text[] = [
  { en: 'East', de: 'Ost' },
  { en: 'South', de: 'Süd' },
  same('West'),
  { en: 'North', de: 'Nord' },
];

/** One letter, for places where the full name does not fit. */
export const windMarks: Text[] = [{ en: 'E', de: 'O' }, same('S'), same('W'), same('N')];

const honorNames: Text[] = [
  ...windNames,
  { en: 'White Dragon', de: 'Weißer Drache' },
  { en: 'Green Dragon', de: 'Grüner Drache' },
  { en: 'Red Dragon', de: 'Roter Drache' },
];

const honorMarks: Text[] = [
  ...windMarks,
  { en: 'Wh', de: 'We' },
  same('Gr'),
  { en: 'Rd', de: 'Ro' },
];

const SUIT_NAMES: Record<string, string> = { m: 'Man', p: 'Pin', s: 'Sou' };

const isHonorCode = (code: TileCode): boolean => code.charAt(1) === 'z';
const honorIndex = (code: TileCode): number => Number(code.charAt(0)) - 1;
const numberOn = (code: TileCode): string => (isRedFive(code) ? '5' : code.charAt(0));

export function tileName(code: TileCode): Text {
  if (isHonorCode(code)) return honorNames[honorIndex(code)]!;
  const name = `${numberOn(code)} ${SUIT_NAMES[code.charAt(1)]}`;
  return isRedFive(code) ? { en: `${name}, red`, de: `${name}, rot` } : same(name);
}

export const tileMark = (code: TileCode): Text =>
  isHonorCode(code) ? honorMarks[honorIndex(code)]! : same(numberOn(code));
