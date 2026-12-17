<script lang="ts">
  import { t } from '../app/language.svelte';
  import { leadingName, meaningOf } from '../content/terms';
  import type { Term } from '../content/types';

  let { term }: { term: Term } = $props();

  const name = $derived(t(leadingName(term)));
  const meaning = $derived(t(meaningOf(term)));
</script>

{#snippet kanji()}
  {#if term.kanji}<span class="kanji" lang="ja">{term.kanji}</span>{/if}
{/snippet}

<span class="name">{name}</span>
{#if name !== meaning}
  {@render kanji()}
  <span>({meaning})</span>
{:else if term.jp}
  <span>({term.jp} {@render kanji()})</span>
{/if}

<style>
  .name {
    font-weight: 700;
  }

  .kanji {
    color: var(--muted);
    font-size: 0.8em;
  }
</style>
