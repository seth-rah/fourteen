<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import type { YakuEntry } from '../../content/yaku';
  import { scoreWin } from '../../engine/score';
  import WinBreakdown from '../../ui/WinBreakdown.svelte';
  import WinningHand from '../../ui/WinningHand.svelte';

  let { entry }: { entry: YakuEntry } = $props();

  let isOpen = $state(false);
  const result = $derived(entry.example ? scoreWin(entry.example) : null);
</script>

<ul class="values">
  {#if entry.closedHan}<li>{t(ui.closed)}: <strong>{entry.closedHan} han</strong></li>{/if}
  {#if entry.openHan}<li>{t(ui.open)}: <strong>{entry.openHan} han</strong></li>{/if}
  {#if entry.closedOnly}<li class="closed-only">{t(ui.closedOnly)}</li>{/if}
</ul>
{#if entry.example && result}
  <div class="example"><WinningHand input={entry.example} /></div>
  <details bind:open={isOpen}>
    <summary>{t(ui.showWhy)}</summary>
    {#if isOpen}<WinBreakdown {result} />{/if}
  </details>
{/if}

<style>
  .example {
    --tile-width: clamp(1.25rem, 5.4vw, 2.3rem);
  }

  .values {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    margin: 0 0 0.9rem;
    padding: 0;
    color: var(--muted);
    list-style: none;
  }

  .values:empty {
    display: none;
  }

  strong,
  .closed-only {
    color: var(--text);
  }

  .closed-only {
    font-weight: 700;
  }

  summary {
    display: inline-block;
    padding: 0.5rem 0;
    color: var(--link);
    font-weight: 600;
    cursor: pointer;
  }
</style>
