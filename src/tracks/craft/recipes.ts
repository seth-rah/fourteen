import type { Text } from '../../content/types';
import type { ItemId } from './items';

export const GRID_SIZE = 3;

/** Nine cells, row by row. */
export type Grid = (ItemId | null)[];

export type RecipeId = 'bread' | 'bed' | 'stone-pickaxe' | 'stairs' | 'slab' | 'wall' | 'door';

interface Recipe {
  shape: Grid[];
  hint: Text;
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
      en: 'Bed: a row of wool above a row of planks.',
      de: 'Bett: eine Reihe Wolle über einer Reihe Bretter.',
    },
  },
  'stone-pickaxe': {
    shape: [row('cobblestone'), [null, 'stick', null], [null, 'stick', null]],
    hint: {
      en: 'Stone pickaxe: cobblestone across the top, two sticks below the middle.',
      de: 'Steinspitzhacke: oben eine Reihe Bruchstein, darunter in der Mitte zwei Stöcke.',
    },
  },
  stairs: {
    shape: [[null, null, 'cobblestone'], [null, 'cobblestone', 'cobblestone'], row('cobblestone')],
    hint: {
      en: 'Stairs: columns of one, two and three blocks.',
      de: 'Treppe: Säulen aus einem, zwei und drei Blöcken.',
    },
  },
  slab: {
    shape: [row('cobblestone')],
    hint: { en: 'Slab: three blocks side by side.', de: 'Stufe: drei Blöcke nebeneinander.' },
  },
  wall: {
    shape: [row('cobblestone'), row('cobblestone')],
    hint: { en: 'Wall: two full rows.', de: 'Mauer: zwei volle Reihen.' },
  },
  door: {
    shape: [row('planks', 2), row('planks', 2), row('planks', 2)],
    hint: { en: 'Door: two columns, three high.', de: 'Tür: zwei Säulen, je drei hoch.' },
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

export function matchRecipe(grid: Grid, wanted: RecipeId[]): RecipeId | null {
  if (!grid.some(Boolean)) return null;
  const placed = trim(rowsOf(grid));
  return (
    wanted.find((id) => {
      const { shape } = recipes[id];
      return isSame(placed, shape) || isSame(mirrored(placed), shape);
    }) ?? null
  );
}

/** The recipe the player is most likely trying, judged by the items in the grid. */
export const closestRecipe = (grid: Grid, wanted: RecipeId[]): RecipeId => {
  const overlap = (id: RecipeId) =>
    grid.filter((item) => item && recipes[id].shape.flat().includes(item)).length;
  return wanted.reduce((best, id) => (overlap(id) > overlap(best) ? id : best));
};
