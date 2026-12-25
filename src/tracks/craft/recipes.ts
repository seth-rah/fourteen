import type { Text } from '../../content/types';
import type { Bag, ItemId } from './items';

export const GRID_SIZE = 3;

/** Nine cells, row by row. */
export type Grid = (ItemId | null)[];

export type RecipeId =
  'bread' | 'bed' | 'stick' | 'stone-pickaxe' | 'stairs' | 'slab' | 'wall' | 'door';

interface Recipe {
  shape: Grid[];
  hint: Text;
  /** What lands in the bag, for recipes that other recipes need. */
  gives?: Bag;
}

const row = (item: ItemId, length = GRID_SIZE): Grid => Array<ItemId>(length).fill(item);

export const recipes: Record<RecipeId, Recipe> = {
  bread: {
    shape: [row('wheat')],
    hint: { en: 'Bread: three wheat side by side.', de: 'Brot: dreimal Weizen nebeneinander.' },
  },
  bed: {
    shape: [row('wool'), row('planks')],
    hint: {
      en: 'Bed: a row of wool above a row of oak planks.',
      de: 'Bett: eine Reihe Wolle über einer Reihe Eichenholzbretter.',
    },
  },
  stick: {
    shape: [row('bamboo-planks', 1), row('bamboo-planks', 1)],
    hint: {
      en: 'Sticks: two bamboo planks, one above the other.',
      de: 'Stöcke: zwei Bambusbretter übereinander.',
    },
    gives: { stick: 4 },
  },
  'stone-pickaxe': {
    shape: [row('cobblestone'), [null, 'stick', null], [null, 'stick', null]],
    hint: {
      en: 'Stone pickaxe: a row of cobblestone at the top, and two sticks below it in the middle.',
      de: 'Steinspitzhacke: oben eine Reihe Bruchstein, darunter in der Mitte zwei Stöcke.',
    },
  },
  stairs: {
    shape: [[null, null, 'cobblestone'], [null, 'cobblestone', 'cobblestone'], row('cobblestone')],
    hint: {
      en: 'Stairs: three columns of cobblestone that are one, two and three blocks high.',
      de: 'Treppe: drei Säulen aus Bruchstein, die einen, zwei und drei Blöcke hoch sind.',
    },
  },
  slab: {
    shape: [row('cobblestone')],
    hint: {
      en: 'Slab: three cobblestone side by side.',
      de: 'Stufe: dreimal Bruchstein nebeneinander.',
    },
  },
  wall: {
    shape: [row('cobblestone'), row('cobblestone')],
    hint: { en: 'Wall: two full rows of cobblestone.', de: 'Mauer: zwei volle Reihen Bruchstein.' },
  },
  door: {
    shape: [row('planks', 2), row('planks', 2), row('planks', 2)],
    hint: {
      en: 'Door: two columns of oak planks side by side, both three planks high.',
      de: 'Tür: zwei Säulen aus Eichenholzbrettern direkt nebeneinander, beide drei Bretter hoch.',
    },
  },
};

const rowsOf = (grid: Grid): Grid[] =>
  Array.from({ length: GRID_SIZE }, (_, index) =>
    grid.slice(index * GRID_SIZE, (index + 1) * GRID_SIZE),
  );

/** Cuts empty rows and columns off the edges, since a recipe may sit anywhere in the grid. */
function trim(rows: Grid[]): Grid[] {
  const usedRows = rows.flatMap((cells, index) => (cells.some(Boolean) ? [index] : []));
  const usedColumns = [0, 1, 2].filter((column) => rows.some((cells) => cells[column]));
  return rows
    .slice(usedRows[0], usedRows.at(-1)! + 1)
    .map((cells) => cells.slice(usedColumns[0], usedColumns.at(-1)! + 1));
}

const isSame = (a: Grid[], b: Grid[]): boolean => JSON.stringify(a) === JSON.stringify(b);

const mirrored = (rows: Grid[]): Grid[] => rows.map((cells) => cells.toReversed());

const withOneKindOfWood = (rows: Grid[]): Grid[] =>
  rows.map((cells) => cells.map((item) => (item === 'bamboo-planks' ? 'planks' : item)));

function findRecipe(
  grid: Grid,
  wanted: RecipeId[],
  simplify = (rows: Grid[]): Grid[] => rows,
): RecipeId | null {
  if (!grid.some(Boolean)) return null;
  const placed = simplify(trim(rowsOf(grid)));
  return (
    wanted.find((id) => {
      const shape = simplify(recipes[id].shape);
      return isSame(placed, shape) || isSame(mirrored(placed), shape);
    }) ?? null
  );
}

export const matchRecipe = (grid: Grid, wanted: RecipeId[]): RecipeId | null =>
  findRecipe(grid, wanted);

/** The shape is right, but this wood is needed for another recipe. */
export const isWrongWood = (grid: Grid, wanted: RecipeId[]): boolean =>
  !matchRecipe(grid, wanted) && findRecipe(grid, wanted, withOneKindOfWood) !== null;

/** The recipe the player is most likely trying, judged by the items in the grid. */
export const closestRecipe = (grid: Grid, wanted: RecipeId[]): RecipeId => {
  const overlap = (id: RecipeId) =>
    grid.filter((item) => item && recipes[id].shape.flat().includes(item)).length;
  return wanted.reduce((best, id) => (overlap(id) > overlap(best) ? id : best));
};
