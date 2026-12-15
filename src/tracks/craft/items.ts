import type { Text } from '../../content/types';
import type { SpriteId } from './sprites';

export const itemNames: Record<SpriteId, Text> = {
  wheat: { en: 'Wheat', de: 'Weizen' },
  wool: { en: 'Wool', de: 'Wolle' },
  planks: { en: 'Oak planks', de: 'Eichenholzbretter' },
  cobblestone: { en: 'Cobblestone', de: 'Bruchstein' },
  bamboo: { en: 'Bamboo', de: 'Bambus' },
  'bamboo-planks': { en: 'Bamboo planks', de: 'Bambusbretter' },
  stick: { en: 'Stick', de: 'Stock' },
  coal: { en: 'Coal', de: 'Kohle' },
  feather: { en: 'Feather', de: 'Feder' },
  dirt: { en: 'Dirt', de: 'Erde' },
  tnt: { en: 'TNT', de: 'TNT' },
  bread: { en: 'Bread', de: 'Brot' },
  bed: { en: 'Bed', de: 'Bett' },
  'stone-pickaxe': { en: 'Stone pickaxe', de: 'Steinspitzhacke' },
  stairs: { en: 'Stairs', de: 'Treppe' },
  slab: { en: 'Slab', de: 'Stufe' },
  wall: { en: 'Wall', de: 'Mauer' },
  door: { en: 'Door', de: 'Tür' },
  chest: { en: 'Chest', de: 'Truhe' },
};

export type ItemId = SpriteId;
export type Bag = Partial<Record<ItemId, number>>;
