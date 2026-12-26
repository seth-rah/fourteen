<script lang="ts">
  import { parseTiles } from '../engine/tiles';
  import Tile from './Tile.svelte';
  import { tilesPerLine } from './tilesPerLine';

  interface Props {
    /** Rows in tile notation; `|` leaves a gap between blocks. */
    rows: string[];
    marks?: boolean;
  }

  let { rows, marks }: Props = $props();

  const parsed = $derived(rows.map((row) => row.split('|').map(parseTiles)));
  /** Whole hands may wrap, so they need a wider gap between each other than between their lines. */
  const showsHands = $derived(parsed.some((blocks) => blocks.length > 2));
</script>

<div class="rows" class:hands={showsHands}>
  {#each parsed as blocks, row (row)}
    <div class="row">
      {#each blocks as tiles, block (block)}
        <span class="block" style:--per-line={tilesPerLine(tiles.length)}>
          {#each tiles as tile, index (index)}<Tile {tile} {marks} />{/each}
        </span>
      {/each}
    </div>
  {/each}
</div>

<style>
  .rows {
    display: grid;
    gap: 0.75rem;
    justify-items: center;
  }

  .hands {
    gap: 1.6rem;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    justify-content: center;
  }

  .block {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 0.35rem 2px;
    justify-content: center;
  }

  @media (max-width: 32rem) {
    .block {
      max-width: calc(var(--per-line) * (var(--hand-tile) + 2px));
    }
  }
</style>
