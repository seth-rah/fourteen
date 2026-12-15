<script lang="ts">
  import { parseTiles } from '../engine/tiles';
  import Tile from './Tile.svelte';

  interface Props {
    /** Rows in tile notation; `|` leaves a gap between blocks. */
    rows: string[];
    marks?: boolean;
  }

  let { rows, marks }: Props = $props();

  const MOST_PER_LINE = 9.5;

  const parsed = $derived(rows.map((row) => row.split('|').map(parseTiles)));
  const longest = $derived(Math.max(...parsed.map((blocks) => blocks.flat().length)));
  const perLine = $derived(Math.min(longest + 0.5, MOST_PER_LINE));
</script>

<div class="rows" style:--per-line={perLine}>
  {#each parsed as blocks, row (row)}
    <div class="row">
      {#each blocks as tiles, block (block)}
        <span class="block">
          {#each tiles as tile, index (index)}<Tile {tile} {marks} />{/each}
        </span>
      {/each}
    </div>
  {/each}
</div>

<style>
  .rows {
    --tile-width: clamp(1.45rem, calc((100vw - 4rem) / var(--per-line)), 3.2rem);
    display: grid;
    gap: 0.75rem;
    justify-items: center;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    justify-content: center;
  }

  .block {
    display: inline-flex;
    gap: 2px;
  }
</style>
