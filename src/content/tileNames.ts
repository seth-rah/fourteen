import { isRedFive, type TileCode } from '../engine/tiles';

const HONORS = [
  { name: 'East', mark: 'E' },
  { name: 'South', mark: 'S' },
  { name: 'West', mark: 'W' },
  { name: 'North', mark: 'N' },
  { name: 'White Dragon', mark: 'Wh' },
  { name: 'Green Dragon', mark: 'Gr' },
  { name: 'Red Dragon', mark: 'Rd' },
];

const SUIT_NAMES: Record<string, string> = { m: 'Man', p: 'Pin', s: 'Sou' };

function describe(code: TileCode): { name: string; mark: string } {
  const suit = code.charAt(1);
  if (suit === 'z') return HONORS[Number(code.charAt(0)) - 1]!;
  const mark = isRedFive(code) ? '5' : code.charAt(0);
  const name = `${mark} ${SUIT_NAMES[suit]}`;
  return { mark, name: isRedFive(code) ? `${name}, red` : name };
}

export const tileName = (code: TileCode): string => describe(code).name;
export const tileMark = (code: TileCode): string => describe(code).mark;
