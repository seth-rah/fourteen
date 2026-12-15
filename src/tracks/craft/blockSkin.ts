import { rankOf, typeOf, type TileCode } from '../../engine/tiles';
import type { TileSkin } from '../../ui/tileSkin';
import BlockTile from './BlockTile.svelte';
import { itemNames, type ItemId } from './items';

const MATERIALS: Record<string, ItemId> = {
  m: 'planks',
  p: 'cobblestone',
  s: 'bamboo',
  '5z': 'wool',
  '6z': 'wheat',
  '7z': 'tnt',
};

/** What a tile is made of. Winds have no block and are not used in this track. */
export function materialOf(tile: TileCode): ItemId {
  const type = typeOf(tile);
  return MATERIALS[type] ?? MATERIALS[type.charAt(1)] ?? 'chest';
}

export const blockSkin: TileSkin = {
  View: BlockTile,
  nameOf(tile) {
    const name = itemNames[materialOf(tile)];
    const type = typeOf(tile);
    if (type.endsWith('z')) return name;
    const height = rankOf(type);
    return { en: `${height} × ${name.en}`, de: `${height} × ${name.de}` };
  },
};
