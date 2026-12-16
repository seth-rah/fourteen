<script lang="ts">
  import { t } from '../app/language.svelte';
  import { shortTermName } from '../content/terms';
  import type { Term } from '../content/types';

  let { term }: { term: Term } = $props();

  const name = $derived(shortTermName(term));
  const meaning = $derived(t({ en: term.en, de: term.de ?? term.en }));
</script>

<span class="name">{name}</span>
{#if term.kanji}<span class="kanji" lang="ja">{term.kanji}</span>{/if}
{#if meaning !== name}<span>({meaning})</span>{/if}

<style>
  .name {
    font-weight: 700;
  }

  .kanji {
    color: var(--muted);
    font-size: 0.8em;
  }
</style>
