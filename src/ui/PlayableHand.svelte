<script lang="ts">
  import { codeOf, type Tile as TileData } from '../engine/tiles';
  import Tile from './Tile.svelte';
  import { useTileSkin } from './tileSkin';

  interface Props {
    label: string;
    tiles: TileData[];
    /** Shown apart from the rest. */
    drawnId?: number | null;
    selectedId?: number | null;
    /** Tiles that may be discarded; all when absent. */
    allowed?: (id: number) => boolean;
    highlightedId?: number | null;
    disabled?: boolean;
    ondiscard: (id: number) => void;
  }

  let {
    label,
    tiles,
    drawnId = null,
    selectedId = $bindable(null),
    allowed = () => true,
    highlightedId = null,
    disabled = false,
    ondiscard,
  }: Props = $props();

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
    ondiscard(id);
  }

  const stateOf = (id: number) => {
    if (selectedId === id) return 'selected';
    if (highlightedId === id) return 'highlight';
    return disabled || allowed(id) ? 'normal' : 'dim';
  };
</script>

<ul aria-label={label}>
  {#each ordered as tile (tile.id)}
    <li class:drawn={tile.id === drawnId}>
      <button
        type="button"
        aria-label={nameOf(codeOf(tile))}
        aria-pressed={selectedId === tile.id}
        aria-disabled={disabled || !allowed(tile.id)}
        onclick={() => press(tile.id)}
      >
        <Tile tile={codeOf(tile)} state={stateOf(tile.id)} />
      </button>
    </li>
  {/each}
</ul>

<style>
  ul {
    --tile-width: var(--hand-tile);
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

  .drawn {
    margin-left: calc(var(--tile-width) * 0.3);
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
