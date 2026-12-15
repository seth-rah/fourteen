import type { TileCode } from '../../engine/tiles';
import type { WinInput } from '../../engine/score';
import type { Bag, ItemId } from './items';
import type { RecipeId } from './recipes';

export const kitRecipes: RecipeId[] = ['bread', 'bed', 'stone-pickaxe'];

/** Enough for everything except the last stick. */
export const startingBag = (): Bag => ({
  cobblestone: 3,
  coal: 1,
  wheat: 3,
  feather: 1,
  planks: 3,
  dirt: 2,
  wool: 3,
  stick: 1,
});

const group = (count: number, item: ItemId, tile: TileCode) =>
  Array.from({ length: count }, () => ({ item, tile }));

/** Every item that went into the kit and the tile it turns into. The last one came last. */
export const kitPieces: { item: ItemId; tile: TileCode }[] = [
  ...group(3, 'wheat', '6z'),
  ...group(3, 'wool', '5z'),
  ...group(3, 'planks', '7m'),
  ...group(3, 'cobblestone', '3p'),
  ...group(2, 'stick', '2s'),
];

export const kitHand: WinInput = {
  concealed: kitPieces.slice(0, -1).map(({ tile }) => tile),
  melds: [],
  winTile: kitPieces.at(-1)!.tile,
  by: 'tsumo',
  players: 4,
  seatWind: 1,
  roundWind: 0,
  doraIndicators: [],
};
