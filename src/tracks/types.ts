import type { SoloSetup } from '../engine/solo';
import type { BlockShape } from '../engine/shape';
import type { Answers } from '../content/question';
import type { Shortcut, Text } from '../content/types';
import type { TileSkin } from '../ui/tileSkin';
import type { WallScript } from '../engine/wall';
import type { PlayerCount } from '../engine/tiles';
import type { Bag } from './craft/items';
import type { RecipeId } from './craft/recipes';

/** What a lesson teaches. After a mistake in a game, the review finds the right lesson through it. */
export type SkillId =
  | 'pin'
  | 'sequence'
  | 'triplet'
  | 'pair'
  | 'draw-discard'
  | 'blocks'
  | 'full-hand'
  | 'all-suits'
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
  | 'closed-game'
  | 'pon'
  | 'chi'
  | 'open-closed'
  | 'no-yaku-trap'
  | 'kan'
  | 'kuikae'
  | 'full-game'
  | 'draws'
  | 'defense'
  | 'points'
  | 'fu'
  | 'more-yaku'
  | 'bigger-waits'
  | 'sanma';

export interface SayScreen {
  type: 'say';
  text: Text;
  /** Rows of tiles in notation. `|` separates blocks, and a loose tile stands alone. */
  tiles?: string[];
  /** The rows show a range or a set of tiles instead of blocks. */
  showsNoBlocks?: true;
}

export interface PickScreen {
  type: 'pick';
  text: Text;
  tiles?: string[];
  options: Answers;
  /** Why the right answer is right. */
  why: Text;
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
  /** A hand with exactly one pair that lacks at most one tile. */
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
  /** Why these tiles fit the blocks. */
  why: Text;
}

/** What the learner has to do: discard one of these tiles, best first, or press a button. */
export type Expected =
  | { discard: string; riichi?: true }
  | { press: 'pon' | 'chi' | 'kan' | 'kita' | 'ron' | 'tsumo' | 'pass'; using?: string };

export interface TableMove {
  say: Text;
  move: Expected;
}

/** A hand at the real table. The learner sits in seat 0 and deals; the others discard what they draw. */
export interface TableScreen {
  type: 'table';
  text: Text;
  players?: PlayerCount;
  script: WallScript;
  /** This player declares Riichi on the given own turn, counted from 1, and then wins if possible. */
  rivalRiichi?: { seat: number; turn: number };
  moves: TableMove[];
  ending?: Text;
}

/** The same tiles scored twice: closed with Riichi, and with one block called. */
export interface CompareScreen {
  type: 'compare';
  text: Text;
  rest: string;
  called: string;
  winTile: string;
}

/** A full East game with the coach. */
export interface MatchScreen {
  type: 'match';
  text: Text;
  /** Leaves out calls and Furiten, and explains after each hand how the game goes on. */
  isFirst?: true;
}

export type Screen = (
  | SayScreen
  | PickScreen
  | BuildScreen
  | BlocksScreen
  | SoloScreen
  | CraftScreen
  | TableScreen
  | CompareScreen
  | MatchScreen
) & {
  /** Starts in the look of the track and turns into tiles once solved. */
  themed?: true;
};

export interface Lesson {
  id: string;
  title: Text;
  teaches: SkillId[];
  screens: Screen[];
  /** Offered once the lesson is done. */
  tryIt?: Shortcut;
}

export interface Stage {
  id: string;
  title: Text;
  /** What the learner can do afterwards. */
  goal: Text;
  lessons: Lesson[];
}

export interface Track {
  id: string;
  title: Text;
  intro: Text;
  skin?: TileSkin;
  /** A page outside the app that leads into this track. */
  entry?: { path: string; title: Text };
  /** Shown after the last lesson of a themed track. It recommends the main tutorial. */
  ending?: { title: Text; text: Text[] };
  stages: Stage[];
}
