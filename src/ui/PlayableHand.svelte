<script module lang="ts">
  import type { Tile as TileData } from '../engine/tiles';

  /** Tiles of the hand that are shown together, with a name below. */
  export interface HandPart {
    kind: 'finished' | 'unfinished' | 'loose';
    label: string;
    tiles: TileData[];
  }
</script>

<script lang="ts">
  import { codeOf } from '../engine/tiles';
  import Tile from './Tile.svelte';
  import { useTileSkin } from './tileSkin';

  interface Props {
    label: string;
    tiles: TileData[];
    /** Sorts the hand into these parts, which hold all of its tiles. */
    parts?: HandPart[];
    /** Shown apart from the rest. */
    drawnId?: number | null;
    selectedId?: number | null;
    /** Tiles that may be discarded; all when absent. */
    allowed?: (id: number) => boolean;
    highlightedIds?: readonly number[];
    isDora?: (tile: TileData) => boolean;
    disabled?: boolean;
    /** Keeps a gap where the next tile will appear. */
    awaitsDraw?: boolean;
    ondiscard: (id: number) => void;
  }

  let {
    label,
    tiles,
    parts,
    drawnId = null,
    selectedId = $bindable(null),
    allowed = () => true,
    highlightedIds = [],
    isDora = () => false,
    disabled = false,
    awaitsDraw = false,
    ondiscard,
  }: Props = $props();

  let list = $state<HTMLElement>();

  const { nameOf } = useTileSkin();

  const ordered = $derived([
    ...tiles.filter(({ id }) => id !== drawnId),
    ...tiles.filter(({ id }) => id === drawnId),
  ]);

  function press(id: number) {
    if (disabled || !allowed(id)) return;
    if (selectedId !== id) {
      selectedId = id;
      return;
    }
    selectedId = null;
    list?.focus();
    ondiscard(id);
  }

  const stateOf = (id: number) => {
    if (selectedId === id) return 'selected';
    if (highlightedIds.includes(id)) return 'highlight';
    return disabled || allowed(id) ? 'normal' : 'dim';
  };
</script>

{#snippet handTile(tile: TileData)}
  <button
    type="button"
    aria-label={nameOf(codeOf(tile))}
    title={isDora(tile) ? 'Dora' : undefined}
    aria-pressed={selectedId === tile.id}
    aria-disabled={disabled || !allowed(tile.id)}
    onclick={() => press(tile.id)}
  >
    <Tile tile={codeOf(tile)} state={stateOf(tile.id)} isDora={isDora(tile)} />
  </button>
{/snippet}

<ul class:sorted={parts} aria-label={label} tabindex="-1" bind:this={list}>
  {#if parts}
    {#each parts as part, index (index)}
      <li class="part {part.kind}">
        <ul class="tiles" aria-label={part.label}>
          {#each part.tiles as tile (tile.id)}<li>{@render handTile(tile)}</li>{/each}
        </ul>
        <span class="name" aria-hidden="true">
          {#if part.kind === 'finished'}✓{/if}
          {part.label}
        </span>
      </li>
    {/each}
  {:else}
    {#each ordered as tile (tile.id)}
      <li class:drawn={tile.id === drawnId}>{@render handTile(tile)}</li>
    {/each}
  {/if}
  {#if awaitsDraw}<li class="drawn gap"></li>{/if}
</ul>

<style>
  ul {
    outline: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem 2px;
    justify-content: center;
    margin: 0;
    padding: 0.8rem 0 0;
    list-style: none;
  }

  li {
    display: flex;
  }

  .sorted {
    gap: 0.6rem 0.5rem;
    align-items: flex-start;
  }

  .part {
    flex-direction: column;
    gap: 0.2rem;
    align-items: center;
    padding: 0.3rem;
    border: 2px solid transparent;
    border-radius: 0.5rem;
  }

  .finished {
    border-color: var(--accent);
  }

  .unfinished {
    border-color: var(--muted);
    border-style: dashed;
  }

  .tiles {
    gap: 2px;
    padding: 0;
  }

  .name {
    font-size: 0.8rem;
    line-height: 1.2;
  }

  .drawn {
    margin-left: calc(var(--hand-tile) * 0.3);
    animation: arrive 200ms ease-out;
  }

  .gap {
    width: var(--hand-tile);
    height: calc(var(--hand-tile) * 1.36);
    border: 2px dashed var(--muted);
    border-radius: 0.3rem;
  }

  @keyframes arrive {
    from {
      opacity: 0;
      transform: translateY(-40%);
    }
  }

  button {
    display: flex;
    padding: 0;
    border: 0;
    border-radius: 0.3rem;
    background: none;
    cursor: pointer;
  }

  [aria-disabled='true'] {
    cursor: default;
  }
</style>
