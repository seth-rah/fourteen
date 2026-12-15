import type { SoloSetup } from '../engine/solo';
import type { BlockShape } from '../engine/shape';
import type { Option } from '../content/question';
import type { Text } from '../content/types';
import type { TileSkin } from '../ui/tileSkin';
import type { Bag } from './craft/items';
import type { RecipeId } from './craft/recipes';

/** Knowledge shared by all tracks: learned in one, it counts in every other. */
export type SkillId =
  | 'pin'
  | 'sequence'
  | 'triplet'
  | 'pair'
  | 'draw-discard'
  | 'blocks'
  | 'full-hand'
  | 'all-suits'
  | 'reading'
  | 'simples'
  | 'honors'
  | 'waits'
  | 'needs-yaku'
  | 'tanyao'
  | 'yakuhai'
  | 'riichi'
  | 'pinfu'
  | 'turns'
  | 'ron-tsumo'
  | 'furiten'
  | 'riichi-table'
  | 'dora'
  | 'pon'
  | 'chi'
  | 'open-closed'
  | 'no-yaku-trap'
  | 'kan'
  | 'kuikae'
  | 'draws'
  | 'defense'
  | 'points'
  | 'fu'
  | 'more-yaku'
  | 'sanma'
  | 'full-game';

export interface SayScreen {
  type: 'say';
  text: Text;
  /** Rows of tiles in notation; `|` leaves a gap. */
  tiles?: string[];
}

export interface PickScreen {
  type: 'pick';
  text: Text;
  tiles?: string[];
  /** The first option is the right one; they are shuffled when shown. */
  options: [Option, Option, Option];
  why: Text;
  marks?: false;
}

export interface BuildScreen {
  type: 'build';
  text: Text;
  tiles: string;
  goal: BlockShape;
}

export interface BlocksScreen {
  type: 'blocks';
  text: Text;
  tiles: string;
}

export interface SoloScreen {
  type: 'solo';
  text: Text;
  setup: Omit<SoloSetup, 'seed'>;
  /** Show the yaku after the win instead of only the blocks. */
  explainWin?: boolean;
}

/** A crafting puzzle whose result turns into tiles. */
export interface CraftScreen {
  type: 'craft';
  text: Text;
  recipe: RecipeId;
  bag: Bag;
  becomes: string;
}

export type Screen = (
  SayScreen | PickScreen | BuildScreen | BlocksScreen | SoloScreen | CraftScreen
) & {
  /** Starts in the look of the track and turns into tiles once solved. */
  themed?: true;
};

export interface Lesson {
  id: string;
  title: Text;
  teaches: SkillId[];
  screens: Screen[];
}

export interface Stage {
  id: string;
  title: Text;
  lessons: Lesson[];
}

export interface Track {
  id: string;
  title: Text;
  intro: Text;
  skin?: TileSkin;
  /** A page outside the app that leads into this track. */
  entry?: { path: string; title: Text };
  stages: Stage[];
}
