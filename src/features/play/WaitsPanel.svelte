<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { totalLeft, waitsAfter } from '../../ai/analysis';
  import { ui } from '../../content/ui';
  import type { PlayerView } from '../../engine/view';
  import TermPopover from '../../ui/TermPopover.svelte';
  import Tile from '../../ui/Tile.svelte';

  interface Props {
    view: PlayerView;
    /** The tile the player thinks about discarding. */
    selectedId: number | null;
    isDeclaringRiichi: boolean;
  }

  let { view, selectedId, isDeclaringRiichi }: Props = $props();

  const selected = $derived(view.hand.find(({ id }) => id === selectedId));
  const { waits, isFuriten } = $derived(waitsAfter(view, selected?.id ?? null));
</script>

{#if isDeclaringRiichi && !selected}
  <p class="panel">{t(ui.riichiPick)}</p>
{:else if waits.length > 0}
  <section class="panel" aria-label={t(ui.waitingFor)}>
    <p>
      {t(selected ? ui.waitsAfterDiscard : ui.waitingFor)}
      <strong>({t(ui.tilesLeft, { n: totalLeft(waits) })})</strong>
      {#if isFuriten}<TermPopover id="furiten" />{/if}
    </p>
    <ul>
      {#each waits as { type, left } (type)}
        <li><Tile tile={type} /> <span>× {left}</span></li>
      {/each}
    </ul>
  </section>
{/if}

<style>
  .panel {
    margin: 0;
    padding: 0.3rem 0.5rem;
    border-radius: 0.5rem;
    background: var(--surface);
    font-size: 0.9rem;
    line-height: 1.3;
  }

  p {
    margin: 0;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 0.6rem;
    margin: 0.2rem 0 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    gap: 0.2rem;
    align-items: center;
    font-weight: 700;
  }
</style>
