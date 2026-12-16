<script lang="ts">
  import type { Meld as MeldData, Seat } from '../../engine/state';
  import {
    codeOf,
    type PlayerCount,
    type Tile,
    type TileCode,
    type TileType,
  } from '../../engine/tiles';
  import Meld from '../../ui/Meld.svelte';
  import { positionOf } from '../../content/positions';

  interface Props {
    meld: MeldData;
    owner: Seat;
    players: PlayerCount;
    isOffer?: boolean;
    pointedType?: TileType | null;
    isDora?: (tile: TileCode) => boolean;
  }

  let { meld, owner, players, isOffer = false, pointedType, isDora }: Props = $props();

  /** The sideways tile points at the player it came from. */
  function arrange({ tiles, calledTileId, from }: MeldData): {
    tiles: Tile[];
    calledIndex?: number;
  } {
    const called = tiles.find(({ id }) => id === calledTileId);
    if (!called || from === undefined) return { tiles };
    const own = tiles.filter(({ id }) => id !== calledTileId);
    const source = positionOf(from, owner, players);
    const calledIndex = source === 'left' ? 0 : source === 'top' ? 1 : own.length;
    return { tiles: own.toSpliced(calledIndex, 0, called), calledIndex };
  }

  const arranged = $derived(arrange(meld));
</script>

<Meld
  tiles={arranged.tiles.map(codeOf)}
  calledIndex={arranged.calledIndex}
  concealedQuad={meld.kind === 'ankan'}
  {isOffer}
  {pointedType}
  {isDora}
/>
