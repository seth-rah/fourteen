<script module lang="ts">
  import type { Tile as TileData } from '../engine/tiles';

  /** Tiles of the hand that are shown together, with a name below. */
  export interface HandPart {
    /** Stays the same while the part changes. */
    id: number | 'loose';
    kind: 'finished' | 'unfinished' | 'loose';
    label: string;
    tiles: TileData[];
  }
</script>

<script lang="ts">
  import { t } from '../app/language.svelte';
  import { ui } from '../content/ui';
  import { codeOf } from '../engine/tiles';
  import Tile from './Tile.svelte';
  import { useTileSkin } from './tileSkin';

  interface Props {
    label: string;
    tiles: TileData[];
    /** Sorts the hand into these parts. A drawn tile that is in no part yet stands on the right. */
    parts?: HandPart[];
    /** Shown apart from the rest. */
    drawnId?: number | null;
    /** Writes on the drawn tile that it is the drawn one. */
    labelsDrawn?: boolean;
    selectedId?: number | null;
    /** Tiles that may be discarded; all when absent. */
    allowed?: (id: number) => boolean;
    highlightedIds?: readonly number[];
    isDora?: (tile: TileData) => boolean;
    disabled?: boolean;
    /** Keeps a gap where the next tile will appear. */
    awaitsDraw?: boolean;
    /** Called instead of selecting a tile while the drawn tile is still on its way into a part. */
    onhurry?: () => void;
    ondiscard: (id: number) => void;
  }

  let {
    label,
    tiles,
    parts,
    drawnId = null,
    labelsDrawn = false,
    selectedId = $bindable(null),
    allowed = () => true,
    highlightedIds = [],
    isDora = () => false,
    disabled = false,
    awaitsDraw = false,
    onhurry,
    ondiscard,
  }: Props = $props();

  let list = $state<HTMLElement>();
  /** The drawn tile that has faded in already, so that it does not do so again in another layout. */
  let arrivedId = $state<number | null>(null);

  const { nameOf } = useTileSkin();

  const ordered = $derived([
    ...tiles.filter(({ id }) => id !== drawnId),
    ...tiles.filter(({ id }) => id === drawnId),
  ]);

  const arriving = $derived(
    parts &&
      tiles.find((tile) => tile.id === drawnId && !parts.some((p) => p.tiles.includes(tile))),
  );

  function press(id: number) {
    if (onhurry) return onhurry();
    if (disabled || !allowed(id)) return;
    if (selectedId !== id) {
      selectedId = id;
      return;
    }
    selectedId = null;
    list?.focus();
    ondiscard(id);
  }

  const OCCUPIED = 'button, a, input, select, label, summary, dialog, [role="dialog"], [popover]';

  /** Safari on phones sends no click for an empty place, and scrolling never ends in this event. */
  function deselectOnEmptyPlace({ target }: PointerEvent) {
    if (target instanceof Element && !target.closest(OCCUPIED)) selectedId = null;
  }

  const hasLabel = ({ id }: TileData) => labelsDrawn && id === drawnId;

  const noteOn = (tile: TileData) => {
    if (isDora(tile)) return 'Dora';
    return hasLabel(tile) ? t(ui.drawn) : undefined;
  };

  const stateOf = (id: number) => {
    if (selectedId === id) return 'selected';
    if (highlightedIds.includes(id)) return 'highlight';
    return disabled || allowed(id) ? 'normal' : 'dim';
  };
</script>

{#snippet handTile(tile: TileData)}
  <button
    type="button"
    data-glide={tile.id}
    aria-label={nameOf(codeOf(tile))}
    title={noteOn(tile)}
    aria-pressed={selectedId === tile.id}
    aria-disabled={disabled || !allowed(tile.id)}
    onclick={() => press(tile.id)}
  >
    <Tile tile={codeOf(tile)} state={stateOf(tile.id)} isDora={isDora(tile)} />
  </button>
  {#if hasLabel(tile)}
    <span class="tag" data-glide="tag" data-fades aria-hidden="true">{t(ui.drawn)}</span>
  {/if}
{/snippet}

<svelte:window onpointerup={deselectOnEmptyPlace} />

<ul class:sorted={parts} aria-label={label} tabindex="-1" bind:this={list}>
  {#if parts}
    {#each parts as part (part.id)}
      <li class="part">
        <span
          class="frame {part.kind}"
          data-glide="frame-{part.id}"
          data-state={part.kind}
          data-fades
        ></span>
        <ul class="tiles" aria-label={part.label}>
          {#each part.tiles as tile (tile.id)}
            <li>{@render handTile(tile)}</li>
          {/each}
        </ul>
        <span class="name" data-glide="name-{part.id}-{part.kind}" data-fades aria-hidden="true">
          {#if part.kind === 'finished'}✓{/if}
          {part.label}
        </span>
      </li>
    {/each}
    <li class="spot" class:taken={arriving}>
      {#if arriving}
        <span
          class="arriving"
          class:arrives={drawnId !== arrivedId}
          onanimationend={() => (arrivedId = drawnId)}
        >
          {@render handTile(arriving)}
        </span>
      {/if}
    </li>
  {:else}
    {#each ordered as tile (tile.id)}
      {@const isDrawn = tile.id === drawnId}
      <li
        class:drawn={isDrawn}
        class:arrives={isDrawn && drawnId !== arrivedId}
        onanimationend={isDrawn ? () => (arrivedId = drawnId) : undefined}
      >
        {@render handTile(tile)}
      </li>
    {/each}
  {/if}
  {#if awaitsDraw && !parts}<li class="drawn gap"></li>{/if}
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
    position: relative;
    display: flex;
  }

  .sorted {
    gap: 0.9rem 0.4rem;
    align-items: flex-start;
  }

  .part {
    flex-direction: column;
    gap: 0.2rem;
    align-items: center;
    padding: calc(0.3rem + 2px);
  }

  .frame {
    position: absolute;
    inset: 0;
    box-sizing: border-box;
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
    position: relative;
    font-size: 0.8rem;
    line-height: 1.2;
  }

  .tag {
    position: absolute;
    bottom: calc(100% - 0.1rem);
    left: 50%;
    z-index: 2;
    padding: 0 0.25rem;
    transform: translateX(-50%);
    border-radius: 0.3rem;
    background: var(--accent);
    color: var(--on-accent);
    font-size: 0.7rem;
    font-weight: 700;
    line-height: 1.3;
    white-space: nowrap;
  }

  .spot {
    box-sizing: border-box;
    width: calc(var(--hand-tile) + 4px);
    height: calc(var(--hand-tile) * 1.36 + 4px);
    margin: 0.3rem;
    border: 2px dashed var(--muted);
    border-radius: 0.3rem;
  }

  .taken {
    border-color: transparent;
  }

  .arriving {
    position: relative;
    display: flex;
  }

  .arrives {
    animation: arrive 250ms ease-out;
  }

  .drawn {
    margin-left: calc(var(--hand-tile) * 0.3);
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
    position: relative;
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
