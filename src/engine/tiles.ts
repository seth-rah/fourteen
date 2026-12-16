export type Suit = 'm' | 'p' | 's';
export type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type HonorRank = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/** Honors: 1z-4z are East, South, West, North; 5z-7z are White, Green, Red. */
export type TileType = `${Rank}${Suit}` | `${HonorRank}z`;
export type RedFive = `0${Suit}`;
export type TileCode = TileType | RedFive;

const TILE_GROUP = /(\d+)([mpsz])/g;
const NOTATION = /^(\d+[mpsz])*$/;

const isTileCode = (code: string): code is TileCode => /^([0-9][mps]|[1-7]z)$/.test(code);

/** Reads compact notation such as `123p55z`; `0` is the red five of its suit. */
export function parseTiles(notation: string): TileCode[] {
  if (!NOTATION.test(notation)) throw new Error(`Invalid tile notation: ${notation}`);
  return [...notation.matchAll(TILE_GROUP)].flatMap(([, ranks = '', suit = '']) =>
    [...ranks].map((rank) => {
      const code = rank + suit;
      if (!isTileCode(code)) throw new Error(`Invalid tile: ${code}`);
      return code;
    }),
  );
}

export const isRedFive = (code: TileCode): code is RedFive => code.startsWith('0');

export interface Tile {
  id: number;
  type: TileType;
  red: boolean;
}

export type PlayerCount = 3 | 4;

const SUITS: Suit[] = ['m', 'p', 's'];
const COPIES = 4;

export const TILE_TYPES: readonly TileType[] = [
  ...SUITS.flatMap((suit) =>
    ([1, 2, 3, 4, 5, 6, 7, 8, 9] as const).map((rank): TileType => `${rank}${suit}`),
  ),
  ...([1, 2, 3, 4, 5, 6, 7] as const).map((rank): TileType => `${rank}z`),
];

const TYPE_ORDER = new Map(TILE_TYPES.map((type, index) => [type, index]));

export const typeIndex = (type: TileType): number => TYPE_ORDER.get(type)!;
export const rankOf = (type: TileType): number => Number(type.charAt(0));
export const suitOf = (type: TileType): Suit | 'z' => type.charAt(1) as Suit | 'z';
export const isHonor = (type: TileType): boolean => suitOf(type) === 'z';
export const isTerminal = (type: TileType): boolean =>
  !isHonor(type) && (rankOf(type) === 1 || rankOf(type) === 9);
export const isTerminalOrHonor = (type: TileType): boolean => isHonor(type) || isTerminal(type);
export const isWind = (type: TileType): boolean => isHonor(type) && rankOf(type) <= 4;

export const startsSequence = (type: TileType): boolean => !isHonor(type) && rankOf(type) <= 7;
/** The sequence that starts with this tile. */
export const sequenceFrom = (type: TileType): TileType[] =>
  [0, 1, 2].map((step) => `${rankOf(type) + step}${suitOf(type)}` as TileType);

export const TILE_KINDS = ['man', 'pin', 'sou', 'winds', 'dragons'] as const;
export type TileKind = (typeof TILE_KINDS)[number];

const KIND_OF_SUIT: Record<Suit, TileKind> = { m: 'man', p: 'pin', s: 'sou' };

export function tileKindOf(type: TileType): TileKind {
  const suit = suitOf(type);
  if (suit !== 'z') return KIND_OF_SUIT[suit];
  return isWind(type) ? 'winds' : 'dragons';
}

export const NORTH: TileType = '4z';

/** Three-player mahjong removes 2-8 of Man. */
export const typesInPlay = (players: PlayerCount): TileType[] =>
  TILE_TYPES.filter((type) => players === 4 || suitOf(type) !== 'm' || isTerminal(type));

export const tileSet = (players: PlayerCount): Tile[] =>
  typesInPlay(players).flatMap((type) =>
    Array.from({ length: COPIES }, (_, copy) => ({
      id: typeIndex(type) * COPIES + copy,
      type,
      red: copy === 0 && rankOf(type) === 5 && !isHonor(type),
    })),
  );

export const typeOf = (code: TileCode): TileType =>
  isRedFive(code) ? (`5${code.charAt(1)}` as TileType) : code;

export const codeOf = (tile: Tile): TileCode =>
  tile.red ? (`0${tile.type.charAt(1)}` as RedFive) : tile.type;

export const compareTiles = (a: Tile, b: Tile): number => a.id - b.id;

export const compareCodes = (a: TileCode, b: TileCode): number =>
  typeIndex(typeOf(a)) - typeIndex(typeOf(b));

export function formatTiles(codes: TileCode[]): string {
  return [...SUITS, 'z']
    .map((suit) => {
      const ranks = codes.filter((code) => code.endsWith(suit)).map((code) => code.charAt(0));
      return ranks.length > 0 ? ranks.join('') + suit : '';
    })
    .join('');
}

/** The tile a dora indicator points at: the next rank, wrapping within its own cycle. */
export function doraFor(indicator: TileCode, players: PlayerCount): TileType {
  const type = typeOf(indicator);
  const rank = rankOf(type);
  if (players === 3 && type === '1m') return '9m';
  if (!isHonor(type)) return `${(rank % 9) + 1}${suitOf(type)}` as TileType;
  return `${rank <= 4 ? (rank % 4) + 1 : ((rank - 4) % 3) + 5}z` as TileType;
}
