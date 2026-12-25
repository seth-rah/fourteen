<script lang="ts">
  import { t } from '../app/language.svelte';
  import { parseRichText } from '../content/richText';
  import type { Text } from '../content/types';
  import TermPopover from './TermPopover.svelte';
  import Tile from './Tile.svelte';

  interface Props {
    text: Text;
    /** Adds the English name of every yaku, for readers who do not know the names yet. */
    namesYakuInFull?: boolean;
  }

  let { text, namesYakuInFull = false }: Props = $props();
</script>

{#each parseRichText(t(text)) as segment, index (index)}
  {#if segment.kind === 'text'}{segment.text}{:else if segment.kind === 'term'}<span
      class="unbroken"
    >
      <TermPopover id={segment.id} label={segment.label} {namesYakuInFull} />{segment.punctuation ??
        ''}
    </span>{:else}<span class="unbroken">
      <span class="tiles">
        {#each segment.tiles as tile, position (position)}<Tile {tile} />{/each}
      </span>{segment.punctuation ?? ''}
    </span>{/if}
{/each}

<style>
  .unbroken {
    white-space: nowrap;
  }

  .tiles {
    display: inline-flex;
    flex-wrap: wrap;
    max-width: 100%;
    gap: 1px;
    margin: 0.15em;
    vertical-align: middle;
  }
</style>
