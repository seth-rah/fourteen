<script lang="ts">
  import { t } from '../app/language.svelte';
  import { kindNames, ui } from '../content/ui';
  import { shapeKind } from '../engine/arrangement';
  import type { TileCode } from '../engine/tiles';
  import Tile from './Tile.svelte';

  interface Props {
    label: string;
    blocks: TileCode[][];
    /** Tiles that belong to no block. */
    loose: TileCode[];
  }

  let { label, blocks, loose }: Props = $props();

  function nameOf(block: TileCode[]): string {
    const kind = shapeKind(block);
    return t(kind ? kindNames[kind] : ui.quad);
  }
</script>

{#snippet part(tiles: TileCode[], name: string, isLoose = false)}
  <li class:loose={isLoose}>
    <span class="tiles">
      {#each tiles as tile, index (index)}<Tile {tile} />{/each}
    </span>
    <span class="name">{name}</span>
  </li>
{/snippet}

<ul aria-label={label}>
  {#each blocks as block, index (index)}{@render part(block, nameOf(block))}{/each}
  {#each loose as tile, index (index)}{@render part([tile], t(ui.alone), true)}{/each}
</ul>

<style>
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    gap: 0.15rem;
    justify-items: center;
    padding: 0.3rem 0.35rem 0.15rem;
    border: 2px solid var(--line);
    border-radius: 0.5rem;
    background: var(--background);
  }

  .loose {
    border-style: dashed;
    border-color: var(--muted);
    background: none;
  }

  .tiles {
    display: inline-flex;
    gap: 1px;
  }

  .name {
    font-size: 0.75rem;
    line-height: 1.2;
  }
</style>
