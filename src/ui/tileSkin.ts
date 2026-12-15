import { getContext, setContext, type Component } from 'svelte';
import { t } from '../app/language.svelte';
import { tileName } from '../content/tileNames';
import type { Text } from '../content/types';
import type { TileCode } from '../engine/tiles';

/** Draws tiles as something else, so a themed track can start from what the learner knows. */
export interface TileSkin {
  View: Component<{ tile: TileCode }>;
  nameOf: (tile: TileCode) => Text;
}

type CurrentSkin = () => TileSkin | undefined;

const KEY = Symbol('tile skin');

export const provideTileSkin = (current: CurrentSkin): void => {
  setContext(KEY, current);
};

/** The skin in use here, if any. `isThemed` stays true after the skin has come off. */
export function useTileSkin() {
  const current = getContext<CurrentSkin | undefined>(KEY);
  return {
    isThemed: current !== undefined,
    get skin() {
      return current?.();
    },
    nameOf(tile: TileCode): string {
      const skin = current?.();
      return skin ? t(skin.nameOf(tile)) : tileName(tile);
    },
  };
}
