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
      en: 'Three wheat. A plant, so it becomes the green tile.',
      de: 'Dreimal Weizen. Eine Pflanze, also wird sie zum grünen Stein.',
    },
    role: { en: 'Three of the same are a group.', de: 'Drei gleiche sind eine Gruppe.' },
  },
  {
    recipe: 'bed',
    item: 'wool',
    tile: '5z',
    count: 3,
    match: {
      en: 'Three white wool. They become the blank white tile.',
      de: 'Dreimal weiße Wolle. Sie wird zum leeren weißen Stein.',
    },
    role: { en: 'Your second group.', de: 'Deine zweite Gruppe.' },
  },
  {
    recipe: 'bed',
    item: 'planks',
    tile: '3m',
    count: 3,
    match: {
      en: 'Three planks. Count the black strokes: three.',
      de: 'Drei Bretter. Zähl die schwarzen Striche: drei.',
    },
    role: { en: 'Your third group.', de: 'Deine dritte Gruppe.' },
  },
  {
    recipe: 'stone-pickaxe',
    item: 'cobblestone',
    tile: '3p',
    count: 3,
    match: {
      en: 'Three stones. Count the circles: three.',
      de: 'Dreimal Bruchstein. Zähl die Kreise: drei.',
    },
    role: { en: 'Your fourth group.', de: 'Deine vierte Gruppe.' },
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
      en: 'Only two of the same: that is the pair.',
      de: 'Nur zwei gleiche: Das ist das Paar.',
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
