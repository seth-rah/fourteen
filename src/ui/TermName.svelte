<script lang="ts">
  import type { Term } from '../content/types';

  let { term }: { term: Term } = $props();
</script>

{#if term.jp}
  <span class="jp">{term.jp}</span>
  {#if term.kanji}<span class="kanji" lang="ja">{term.kanji}</span>{/if}
  <span class="en">({term.en})</span>
{:else}
  <span class="jp">{term.en}</span>
{/if}

<style>
  .jp {
    font-weight: 700;
  }

  .kanji {
    color: var(--muted);
    font-size: 0.8em;
  }
</style>
