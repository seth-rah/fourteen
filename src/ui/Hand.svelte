<script lang="ts">
  import type { TileCode } from '../engine/tiles';
  import Tile, { type TileState } from './Tile.svelte';

  interface Props {
    tiles: TileCode[];
    label?: string;
    stateOf?: (index: number) => TileState;
    onpick?: (index: number) => void;
  }

  let { tiles, label, stateOf = () => 'normal', onpick }: Props = $props();
</script>

<ul class="hand" class:pickable={onpick} aria-label={label}>
  {#each tiles as tile, index (index)}
    <li>
      {#if onpick}
        <button
          type="button"
          aria-pressed={stateOf(index) === 'selected'}
          onclick={() => onpick(index)}
        >
          <Tile {tile} state={stateOf(index)} />
        </button>
      {:else}
        <Tile {tile} state={stateOf(index)} />
      {/if}
    </li>
  {/each}
</ul>

<style>
  .hand {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pickable {
    --tile-width: var(--hand-tile);
    row-gap: 0.8rem;
    justify-content: center;
  }

  li {
    display: flex;
  }

  button {
    display: flex;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }
</style>
