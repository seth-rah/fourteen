<script lang="ts">
  import { parseTiles } from '../engine/tiles';
  import Tile from './Tile.svelte';

  interface Props {
    /** Rows in tile notation; `|` leaves a gap between blocks. */
    rows: string[];
    marks?: boolean;
  }

  let { rows, marks }: Props = $props();

  const parsed = $derived(rows.map((row) => row.split('|').map(parseTiles)));
</script>

<div class="rows">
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
    flex-wrap: wrap;
    gap: 2px;
    justify-content: center;
  }
</style>
