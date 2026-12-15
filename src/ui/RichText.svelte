<script lang="ts">
  import { t } from '../app/language.svelte';
  import { parseRichText } from '../content/richText';
  import type { Text } from '../content/types';
  import TermPopover from './TermPopover.svelte';
  import Tile from './Tile.svelte';

  let { text }: { text: Text } = $props();
</script>

{#each parseRichText(t(text)) as segment, index (index)}
  {#if segment.kind === 'text'}{segment.text}{:else if segment.kind === 'term'}<TermPopover
      id={segment.id}
      label={segment.label}
    />{:else}<span class="tiles">
      {#each segment.tiles as tile, position (position)}<Tile {tile} />{/each}
    </span>{/if}
{/each}

<style>
  .tiles {
    --tile-width: 1.7rem;
    display: inline-flex;
    gap: 1px;
    margin-inline: 0.15em;
    vertical-align: middle;
  }
</style>
