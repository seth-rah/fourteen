import {
  availableTypes,
  bestArrangement,
  blocksAround,
  blocksWanted,
  findFamiliar,
  takeOut,
  winningSplits,
  type Arrangement,
  type WinningSplit,
} from './arrangement';
import { blockShape, partsOfCompleteHand } from './shape';
import { carriesGoal, isSoloWon, without, type SoloState } from './solo';
import { codeOf, compareTiles, typeOf, type Tile, type TileCode, type TileType } from './tiles';

export interface SoloBlock {
  /** Stays the same as long as the block does, also when a tile joins it. */
  id: number;
  tiles: Tile[];
  isFinished: boolean;
}

/** What the player has built so far. */
export interface SoloBlocks {
  /** Groups and the pair are finished. Two tiles that need a third are not, nor is any further pair. */
  blocks: SoloBlock[];
  loose: Tile[];
  /** Blocks in a full hand. */
  total: number;
  /** The right discard leads to tenpai. */
  isReady: boolean;
  /** All groups are finished, so a loose tile only has to become a pair. */
  needsOnlyPair: boolean;
  hasSparePair: boolean;
  hasTooMany: boolean;
}

interface View {
  /** The drawn tile is left out while it is still on its way. */
  withDrawn?: boolean;
  /** The blocks that the player sees now. They change as little as possible. */
  before?: SoloBlocks;
  /** The tile to discard, which is then loose or in a block too many. */
  around?: Tile;
}

const codes = (tiles: Tile[]): TileCode[] => tiles.map(codeOf);

function arrange(hand: Tile[], familiar: Tile[][], around?: Tile): Arrangement {
  const known = familiar.map(codes);
  return around
    ? blocksAround(codes(hand), codeOf(around), known).arrangement
    : bestArrangement(codes(hand), [], known);
}

/** Turns codes into the tiles of the hand. A block that was there before gets the same tiles again. */
function dealOut(hand: Tile[], drawnId: number, familiar: SoloBlock[], split: TileCode[][]) {
  const supply = [...without(hand, drawnId), ...hand.filter(({ id }) => id === drawnId)];
  const takeOne = (fits: (tile: Tile) => boolean): Tile =>
    supply.splice(supply.findIndex(fits), 1)[0]!;
  const takeCodes = (wanted: TileCode[]): Tile[] =>
    wanted.map((code) => takeOne(({ type }) => type === typeOf(code)));

  const found = findFamiliar(
    familiar.map(({ tiles }) => codes(tiles)),
    split,
  );
  const survivors = familiar.flatMap(({ id, tiles }, index) => {
    const block = found[index];
    if (!block) return [];
    tiles.forEach((own) => takeOne((tile) => tile.id === own.id));
    const { rest } = takeOut(
      block,
      tiles.map(({ type }) => type),
    )!;
    return [{ id, tiles, joining: rest }];
  });
  const kept = survivors.map(({ id, tiles, joining }) => ({
    id,
    tiles: [...tiles, ...takeCodes(joining)].sort(compareTiles),
  }));
  const added = split
    .filter((block) => !found.includes(block))
    .map(takeCodes)
    .map((tiles) => ({ id: tiles[0]!.id, tiles }));
  return { placed: [...kept, ...added], loose: supply.sort(compareTiles) };
}

const isPair = ({ tiles }: { tiles: Tile[] }): boolean => blockShape(codes(tiles)) === 'pair';

/** Splits the hand into blocks. They only change when a new tile or the advice needs it. */
export function soloBlocks(
  state: SoloState,
  { withDrawn = true, before, around }: View = {},
): SoloBlocks {
  const { drawnId, setup } = state;
  const isWon = withDrawn && isSoloWon(state);
  const isOnlyPassing = state.riichi && !isWon;
  const hand = withDrawn && !isOnlyPassing ? state.hand : without(state.hand, drawnId);
  const familiar = (before?.blocks ?? []).filter(({ tiles }) =>
    tiles.every((own) => hand.some(({ id }) => id === own.id)),
  );
  const { blocks: split, missing } = arrange(
    hand,
    familiar.map(({ tiles }) => tiles),
    around,
  );
  const isSpecialHand = isWon && missing > 0;
  const { placed, loose } = dealOut(
    hand,
    drawnId,
    familiar,
    isSpecialHand ? partsOfCompleteHand(codes(hand)) : split,
  );

  const pairs = placed.filter(isPair);
  const wasFinished = ({ id }: { id: number }) =>
    familiar.some((block) => block.id === id && block.isFinished);
  const reasonsAgainst = (pair: { id: number; tiles: Tile[] }): number =>
    4 * Number(carriesGoal(state, pair.tiles[0]!)) +
    2 * Number(pair.tiles[0]!.type === around?.type) +
    Number(!wasFinished(pair));
  const finishedPair = pairs.toSorted((a, b) => reasonsAgainst(a) - reasonsAgainst(b))[0];
  const blocks = placed.map((block) => ({
    ...block,
    isFinished:
      isWon ||
      block === finishedPair ||
      (!isPair(block) && blockShape(codes(block.tiles)) !== null),
  }));
  const total = isSpecialHand ? blocks.length : blocksWanted(setup.size);
  return {
    blocks: before
      ? blocks
      : blocks.toSorted((a, b) => Number(b.isFinished) - Number(a.isFinished)),
    loose,
    total,
    isReady: missing === 1,
    needsOnlyPair: missing === 1 && pairs.length === 0,
    hasSparePair: pairs.length > 1,
    hasTooMany: blocks.length > total,
  };
}

/** Every tile that wins with the tiles held before the draw. Empty when they are not tenpai. */
export function soloWins(state: SoloState): WinningSplit[] {
  const held = without(state.hand, state.drawnId);
  const winsWith = (type: TileType): boolean => {
    const drawn = { id: -1, type, red: false };
    return isSoloWon({ ...state, hand: [...held, drawn], drawnId: drawn.id });
  };
  return winningSplits(codes(held), 4).filter(({ tile }) => winsWith(tile));
}

/** The wins that these blocks do not suggest, each with the blocks that would change. */
export function hiddenWins({ blocks, loose }: SoloBlocks, wins: WinningSplit[]): WinningSplit[] {
  const hand = codes([...blocks.flatMap(({ tiles }) => tiles), ...loose]);
  const unfinished = blocks.filter(({ isFinished }) => !isFinished);
  const isSuggested = (tile: TileType): boolean =>
    loose.some(({ type }) => type === tile) ||
    unfinished.some(({ tiles }) => availableTypes(codes(tiles), hand).includes(tile));
  const kindsIn = (tiles: TileCode[]) => tiles.map(typeOf).sort().join();
  const finished = blocks
    .filter(({ isFinished }) => isFinished)
    .map(({ tiles }) => kindsIn(codes(tiles)));
  return wins
    .filter(({ tile }) => !isSuggested(tile))
    .map(({ tile, blocks: split }) => ({
      tile,
      blocks: split.filter((block) => !finished.includes(kindsIn(block))),
    }));
}
