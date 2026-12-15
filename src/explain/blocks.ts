import { type MeldKind, type WinInput, type WinResult } from '../engine/score';
import { compareCodes, typeOf, type TileCode, type TileType } from '../engine/tiles';

export type BlockKind = 'sequence' | 'triplet' | 'quad' | 'pair' | 'single';

export interface Block {
  kind: BlockKind;
  tiles: TileCode[];
  /** Taken from another player with Chi, Pon or an open Kan. */
  open: boolean;
  /** False for open blocks and for a triplet finished by Ron. */
  concealed: boolean;
  meld?: { kind: MeldKind; calledIndex?: number };
}

export interface TileRef {
  block: number;
  index: number;
}

export interface SplitHand {
  blocks: Block[];
  winning: TileRef;
}

interface Group {
  types: TileType[];
  isFinalWait: boolean;
}

/** The scorer only sees plain fives, so the real tiles are dealt back into its groups here. */
class ConcealedTiles {
  private left: TileCode[];

  constructor(private input: WinInput) {
    this.left = [...input.concealed];
  }

  fill({ types, isFinalWait }: Group): TileCode[] {
    const { winTile } = this.input;
    let winTilePending = isFinalWait;
    return types.map((type) => {
      if (winTilePending && type === typeOf(winTile)) {
        winTilePending = false;
        return winTile;
      }
      const index = this.left.findIndex((code) => typeOf(code) === type);
      return this.left.splice(index, 1)[0]!;
    });
  }
}

function concealedGroups({ reading, input }: WinResult): Group[] {
  const winType = typeOf(input.winTile);
  if (reading.isStandardHand) {
    const own = reading.groups.filter(
      ({ type, open }) => !open && (type === 'run' || type === 'triplet'),
    );
    return [...own, reading.pair].map(({ tiles, isFinalWait }) => ({
      types: tiles.map(typeOf),
      isFinalWait,
    }));
  }
  const types = [...input.concealed, input.winTile].map(typeOf).sort(compareCodes);
  return [...Map.groupBy(types, (type) => type)].map(([type, same]) => ({
    types: same,
    isFinalWait: type === winType,
  }));
}

function kindOf(types: TileType[]): BlockKind {
  if (types.length === 1) return 'single';
  if (types.length === 2) return 'pair';
  if (types.length === 4) return 'quad';
  return types[0] === types[1] ? 'triplet' : 'sequence';
}

export function splitHand(result: WinResult): SplitHand {
  const { input } = result;
  const own = new ConcealedTiles(input);
  const groups = concealedGroups(result);

  const concealed = groups.map((group): Block => {
    const kind = kindOf(group.types);
    const finishedByRon = kind === 'triplet' && group.isFinalWait && input.by === 'ron';
    return { kind, tiles: own.fill(group), open: false, concealed: !finishedByRon };
  });
  const melds = input.melds.map(({ kind, tiles, calledIndex }): Block => {
    const isOpen = kind !== 'ankan';
    return {
      kind: kindOf(tiles.map(typeOf)),
      tiles,
      open: isOpen,
      concealed: !isOpen,
      meld: { kind, calledIndex: isOpen ? calledIndex : undefined },
    };
  });

  const block = groups.findIndex(({ isFinalWait }) => isFinalWait);
  const index = concealed[block]!.tiles.indexOf(input.winTile);
  return { blocks: [...concealed, ...melds], winning: { block, index } };
}

export const refsWhere = (
  blocks: Block[],
  matches: (tile: TileCode, block: Block) => boolean,
): TileRef[] =>
  blocks.flatMap((block, position) =>
    block.tiles.flatMap((tile, index) =>
      matches(tile, block) ? [{ block: position, index }] : [],
    ),
  );

export const refsToBlocks = (blocks: Block[], matches: (block: Block) => boolean): TileRef[] =>
  refsWhere(blocks, (_tile, block) => matches(block));
