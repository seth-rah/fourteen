import type { Text } from '../../content/types';
import type { TileCode } from '../../engine/tiles';
import type { WinInput } from '../../engine/score';
import type { Bag, ItemId } from './items';
import type { RecipeId } from './recipes';

export const kitRecipes: RecipeId[] = ['bread', 'bed', 'stick', 'stone-pickaxe'];

/** Enough for everything except the last bamboo plank. */
export const startingBag = (): Bag => ({
  cobblestone: 3,
  coal: 1,
  wheat: 3,
  feather: 1,
  planks: 3,
  dirt: 2,
  wool: 3,
  'bamboo-planks': 1,
});

/** Equal items from one recipe and the equal tiles they turn into. */
export interface KitGroup {
  recipe: RecipeId;
  item: ItemId;
  tile: TileCode;
  count: number;
  /** Why this tile fits the item. */
  match: Text;
  /** What the tiles are in a hand. */
  role: Text;
}

/** In the order of the reveal. The pair comes last, because the chest completed it. */
export const kitGroups: KitGroup[] = [
  {
    recipe: 'bread',
    item: 'wheat',
    tile: '6z',
    count: 3,
    match: {
      en: 'Three wheat. Wheat is a plant, so it becomes the green tile.',
      de: 'Dreimal Weizen. Weizen ist eine Pflanze, also wird daraus der grüne Stein.',
    },
    role: {
      en: 'Three of the same tile make a group.',
      de: 'Drei gleiche Steine sind eine Gruppe.',
    },
  },
  {
    recipe: 'bed',
    item: 'wool',
    tile: '5z',
    count: 3,
    match: {
      en: 'Three white wool. White wool becomes the white tile, which is blank.',
      de: 'Dreimal weiße Wolle. Daraus wird der weiße Stein, der ganz leer ist.',
    },
    role: {
      en: 'These three tiles are your second group.',
      de: 'Diese drei Steine sind deine zweite Gruppe.',
    },
  },
  {
    recipe: 'bed',
    item: 'planks',
    tile: '3m',
    count: 3,
    match: {
      en: 'Three planks. The tile has three black strokes.',
      de: 'Drei Bretter. Auf dem Stein sind drei schwarze Striche.',
    },
    role: {
      en: 'These three tiles are your third group.',
      de: 'Diese drei Steine sind deine dritte Gruppe.',
    },
  },
  {
    recipe: 'stone-pickaxe',
    item: 'cobblestone',
    tile: '3p',
    count: 3,
    match: {
      en: 'Three cobblestone. The tile has three circles.',
      de: 'Dreimal Bruchstein. Auf dem Stein sind drei Kreise.',
    },
    role: {
      en: 'These three tiles are your fourth group.',
      de: 'Diese drei Steine sind deine vierte Gruppe.',
    },
  },
  {
    recipe: 'stick',
    item: 'bamboo-planks',
    tile: '2s',
    count: 2,
    match: {
      en: 'Two bamboo planks. The tile shows two pieces of bamboo.',
      de: 'Zwei Bambusbretter. Der Stein zeigt zwei Stücke Bambus.',
    },
    role: {
      en: 'You only have two copies of this tile, so these two tiles are the pair.',
      de: 'Von diesem Stein hast du nur zwei, sie bilden also das Paar.',
    },
  },
];

/** Every item that was gathered for the kit and the tile it turns into. */
export const kitPieces = kitGroups.flatMap(({ count, item, tile }) =>
  Array.from({ length: count }, () => ({ item, tile })),
);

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
