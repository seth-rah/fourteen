<script lang="ts">
  import type { TileCode } from '../engine/tiles';
  import Tile from './Tile.svelte';

  interface Props {
    tiles: TileCode[];
    /** Position of the tile taken from another player, drawn sideways. */
    calledIndex?: number;
    /** A concealed quad shows its two outer tiles face down. */
    concealedQuad?: boolean;
  }

  let { tiles, calledIndex, concealedQuad = false }: Props = $props();

  const isOuter = (index: number) => index === 0 || index === tiles.length - 1;
</script>

<span class="meld" role="group">
  {#each tiles as tile, index (index)}
    <Tile {tile} sideways={index === calledIndex} faceDown={concealedQuad && isOuter(index)} />
  {/each}
</span>

<style>
  .meld {
    display: inline-flex;
    align-items: flex-end;
    gap: 1px;
  }
</style>
