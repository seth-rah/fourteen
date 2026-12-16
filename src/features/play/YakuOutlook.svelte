<script lang="ts">
  import { t } from '../../app/language.svelte';
  import {
    canStillRiichi,
    hasOpenHand,
    reachableYaku,
    type ReadyWait,
    type YakuGoal,
  } from '../../ai/readiness';
  import type { TermId } from '../../content/terms';
  import { ui } from '../../content/ui';
  import type { PlayerView } from '../../engine/view';
  import TermPopover from '../../ui/TermPopover.svelte';
  import Tile from '../../ui/Tile.svelte';

  interface Props {
    view: PlayerView;
    /** The tile the player thinks about discarding. */
    discardId: number | null;
    /** What the hand waits for; empty when more than one tile is missing. */
    waits: ReadyWait[];
  }

  let { view, discardId, waits }: Props = $props();

  const isOpen = $derived(hasOpenHand(view));
  const winning = $derived(waits.filter(({ yaku }) => yaku.length > 0));
  const isSafe = $derived(winning.length > 0 && winning.length === waits.length);
  /** Yaku that count whichever tile comes; when there are none, all that could count. */
  const names = $derived.by((): TermId[] => {
    const all = [...new Set(winning.flatMap(({ yaku }) => yaku))];
    const always = all.filter((id) => winning.every(({ yaku }) => yaku.includes(id)));
    return always.length > 0 ? always : all;
  });
  const goals = $derived(isOpen && winning.length === 0 ? reachableYaku(view, discardId) : []);
  const isOnTrack = $derived(waits.length === 0 && goals[0]?.missing === 0);
</script>

{#snippet list(ids: TermId[])}
  {#each ids as id, index (id)}{index > 0 ? ', ' : ''}<TermPopover {id} />{/each}
{/snippet}

{#snippet goalList(shown: YakuGoal[])}
  <ul aria-label={t(ui.yakuGoals)}>
    {#each shown as { id, missing } (id)}
      <li>
        <TermPopover {id} />
        {#if missing > 0}
          ({missing === 1 ? t(ui.oneTileToGo) : t(ui.tilesToGo, { n: missing })})
        {/if}
      </li>
    {/each}
  </ul>
{/snippet}

{#if isSafe}
  <p>Yaku: {@render list(names)}</p>
{:else if winning.length > 0}
  <p>
    {t(ui.yakuOnlyWith)}
    {#each winning as { type } (type)}<Tile tile={type} />{/each}: {@render list(names)}
  </p>
{:else if !isOpen}
  <p>{t(canStillRiichi(view) ? ui.yakuNeedsRiichi : ui.yakuOnlyTsumo)}</p>
{:else if isOnTrack}
  <p>
    {t(ui.yakuOnTrack)}
    {@render list(goals.filter(({ missing }) => missing === 0).map(({ id }) => id))}
  </p>
{:else if goals.length > 0}
  <p>{t(ui.yakuMissing)}</p>
  {@render goalList(goals)}
{:else}
  <p>{t(ui.yakuOutOfReach)}</p>
{/if}

<style>
  p {
    margin: 0.3rem 0 0;
  }

  ul {
    margin: 0.1rem 0 0;
    padding-left: 1.1rem;
  }
</style>
