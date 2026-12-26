import {
  arrangementOf,
  bestArrangement,
  blocksAround,
  blocksWanted,
  unfinishedBlocks,
  type Arrangement,
} from './arrangement';
import { bestDiscard, carriesGoal, isFinished, without, type SoloState } from './solo';
import { codeOf, typeOf, type Tile, type TileCode } from './tiles';
import { blockShape } from './shape';

/** What the player has built so far. */
export interface SoloBlocks {
  /** Groups, and one pair. */
  finished: Tile[][];
  /** Two tiles that need a third tile, which includes every further pair. */
  unfinished: Tile[][];
  loose: Tile[];
  /** Blocks in a full hand. */
  total: number;
  /** The right discard leads to tenpai. */
  isReady: boolean;
  /** All groups are finished, so a loose tile only has to become a pair. */
  needsOnlyPair: boolean;
  hasSparePair: boolean;
}

function arrange(state: SoloState, isDrawing: boolean): Arrangement {
  const hand = state.hand.map(codeOf);
  const drawn = codeOf(state.hand.find(({ id }) => id === state.drawnId)!);
  const held = without(state.hand, state.drawnId).map(codeOf);
  if (isDrawing) return bestArrangement(held);
  if (isFinished(state)) return bestArrangement(hand);
  if (state.riichi) {
    const { blocks, loose } = bestArrangement(held);
    return arrangementOf(blocks, [...loose, drawn]);
  }
  return blocksAround(hand, codeOf(bestDiscard(state))).arrangement;
}

/** Hands out the tiles of a hand by their kind, the drawn tile last. */
function tileSupply({ hand, drawnId }: SoloState) {
  const supply = hand.toSorted((a, b) => Number(a.id === drawnId) - Number(b.id === drawnId));
  const take = (code: TileCode): Tile => {
    const index = supply.findIndex(({ type }) => type === typeOf(code));
    return supply.splice(index, 1)[0]!;
  };
  return (codes: TileCode[]): Tile[] => codes.map(take);
}

/** Splits the hand the way the hint sees it. A tile that is still being drawn is left out. */
export function soloBlocks(state: SoloState, { isDrawing = false } = {}): SoloBlocks {
  const { blocks, loose, missing } = arrange(state, isDrawing);
  const take = tileSupply(state);
  const pairs = blocks.filter((block) => blockShape(block) === 'pair');
  const mustGrow = ([code]: TileCode[]) =>
    state.hand.some((tile) => tile.type === typeOf(code!) && carriesGoal(state, tile));
  const finishedPair = pairs.find((pair) => !mustGrow(pair)) ?? pairs[0];
  const isUnfinished = (block: TileCode[]) =>
    block !== finishedPair && unfinishedBlocks(blocks).includes(block);
  return {
    finished: blocks.filter((block) => !isUnfinished(block)).map(take),
    unfinished: blocks.filter(isUnfinished).map(take),
    loose: take(loose),
    total: blocksWanted(state.setup.size),
    isReady: missing === 1,
    needsOnlyPair: missing === 1 && pairs.length === 0,
    hasSparePair: pairs.length > 1,
  };
}
