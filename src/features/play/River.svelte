<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import type { RiverTile } from '../../engine/state';
  import { codeOf, type TileType } from '../../engine/tiles';
  import Tile from '../../ui/Tile.svelte';

  interface Props {
    tiles: RiverTile[];
    label: string;
    /** The tile that can be claimed right now. */
    offeredId: number | null;
    /** Points out every tile of this type. */
    pointedType?: TileType | null;
  }

  let { tiles, label, offeredId, pointedType = null }: Props = $props();

  const PER_ROW = 6;
  const FULL_ROWS = 2;

  /** Two rows of six, then one row that takes the rest. */
  const rows = $derived([
    ...Array.from({ length: FULL_ROWS }, (_, row) =>
      tiles.slice(row * PER_ROW, (row + 1) * PER_ROW),
    ),
    tiles.slice(FULL_ROWS * PER_ROW),
  ]);
</script>

<ol aria-label={label}>
  {#each rows as row, index (index)}
    <li class="row">
      {#each row as { tile, tsumogiri, riichi, called } (tile.id)}
        <span class="discard" class:tsumogiri class:called class:offered={tile.id === offeredId}>
          <Tile
            tile={codeOf(tile)}
            sideways={riichi}
            state={tile.type === pointedType && !called ? 'highlight' : 'normal'}
          />
          {#if called}<span class="visually-hidden">{t(ui.takenByOther)}</span>
          {:else if tsumogiri}<span class="visually-hidden">{t(ui.discardedAsDrawn)}</span>{/if}
        </span>
      {/each}
    </li>
  {/each}
</ol>

<style>
  ol {
    display: grid;
    gap: 1px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .row {
    display: flex;
    gap: 1px;
    align-items: flex-end;
    min-height: calc(var(--tile-width) * 1.36);
  }

  .discard {
    display: flex;
    border-radius: 0.2rem;
    animation: land 180ms ease-out;
  }

  .tsumogiri {
    filter: brightness(0.8);
  }

  .called {
    opacity: 0.3;
  }

  .offered {
    outline: 3px solid var(--accent);
    outline-offset: 1px;
  }

  @keyframes land {
    from {
      opacity: 0;
      transform: translateY(60%);
    }
  }
</style>
