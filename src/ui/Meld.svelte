<script lang="ts">
  import type { TileCode } from '../engine/tiles';
  import Tile from './Tile.svelte';

  interface Props {
    tiles: TileCode[];
    /** Position of the tile taken from another player, drawn sideways. */
    calledIndex?: number;
    /** A concealed quad shows its two outer tiles face down. */
    concealedQuad?: boolean;
    /** Points out the tile that would be taken from another player. */
    isOffer?: boolean;
  }

  let { tiles, calledIndex, concealedQuad = false, isOffer = false }: Props = $props();

  const isOuter = (index: number) => index === 0 || index === tiles.length - 1;
</script>

<span class="meld" role="group">
  {#each tiles as tile, index (index)}
    <Tile
      {tile}
      sideways={index === calledIndex}
      faceDown={concealedQuad && isOuter(index)}
      state={isOffer && index === calledIndex ? 'highlight' : 'normal'}
    />
  {/each}
</span>

<style>
  .meld {
    display: inline-flex;
    align-items: flex-end;
    gap: 1px;
  }
</style>
