<script lang="ts">
  import type { TileCode } from '../engine/tiles';
  import Tile, { type TileState } from './Tile.svelte';

  interface Props {
    tile: TileCode;
    /** Stands centred below the tile without taking up room of its own. */
    caption?: string;
    captionTitle?: string;
    state?: TileState;
    sideways?: boolean;
  }

  let { tile, caption, captionTitle, state, sideways }: Props = $props();
</script>

<span class="tile">
  <Tile {tile} {state} {sideways} />
  {#if caption}<span class="caption" title={captionTitle}>{caption}</span>{/if}
</span>

<style>
  .tile {
    position: relative;
    display: inline-flex;
  }

  .caption {
    position: absolute;
    top: 100%;
    left: 50%;
    translate: -50% 5px;
    color: var(--link);
    font-size: 0.75rem;
    font-weight: 800;
    line-height: 1;
    white-space: nowrap;
  }
</style>
