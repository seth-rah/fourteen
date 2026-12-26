<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { settings } from '../../app/store.svelte';
  import { totalLeft } from '../../ai/analysis';
  import { hasOpenHand, readyDiscards, readyNow, type ReadyWait } from '../../ai/readiness';
  import { fill } from '../../content/fill';
  import { tileName } from '../../content/tileNames';
  import { ui } from '../../content/ui';
  import { codeOf } from '../../engine/tiles';
  import type { PlayerView } from '../../engine/view';
  import RichText from '../../ui/RichText.svelte';
  import TermPopover from '../../ui/TermPopover.svelte';
  import Tile from '../../ui/Tile.svelte';
  import YakuOutlook from './YakuOutlook.svelte';

  interface Props {
    view: PlayerView;
    /** The tile the player thinks about discarding. */
    selectedId: number | null;
    isDeclaringRiichi: boolean;
    /** Shows nothing but the waits, so that a lesson keeps the attention. */
    isPlain: boolean;
    onselect: (id: number) => void;
  }

  let { view, selectedId, isDeclaringRiichi, isPlain, onselect }: Props = $props();

  const selected = $derived(view.hand.find(({ id }) => id === selectedId));
  const hasNotice = $derived(settings.readyNotice && !isPlain && !isDeclaringRiichi);
  const isChoosing = $derived(
    view.turn === view.seat && !selected && !view.players[view.seat]!.riichi,
  );
  const choices = $derived(hasNotice && isChoosing ? readyDiscards(view) : []);
  const ready = $derived(choices.length > 0 ? null : readyNow(view, selected?.id ?? null));
  const hasYaku = (waits: ReadyWait[]) => waits.some(({ yaku }) => yaku.length > 0);
  const needsOutlook = $derived(
    hasNotice &&
      (hasOpenHand(view) ? !choices.some(({ waits }) => hasYaku(waits)) : ready !== null),
  );
</script>

{#if isDeclaringRiichi && !selected}
  <p class="panel">{t(ui.riichiPick)}</p>
{:else if choices.length > 0}
  <section class="panel" aria-label={t(ui.readyChoices)}>
    <p><TermPopover id="tenpai" />: {t(ui.readyIfDiscarded)}</p>
    <ul class="choices">
      {#each choices as { tile, waits, isFuriten } (tile.id)}
        <li>
          <button
            type="button"
            aria-label={t(tileName(codeOf(tile)))}
            onclick={() => onselect(tile.id)}
          >
            <Tile tile={codeOf(tile)} />
          </button>
          <span class="facts">
            <strong>{t(ui.waitingTiles, { n: totalLeft(waits) })}</strong>
            {#if isFuriten}<TermPopover id="furiten" />{/if}
            <span>
              {t(
                !hasYaku(waits)
                  ? ui.noYaku
                  : waits.every(({ yaku }) => yaku.length > 0)
                    ? ui.withYaku
                    : ui.sometimesYaku,
              )}
            </span>
          </span>
        </li>
      {/each}
    </ul>
    {#if needsOutlook}<YakuOutlook {view} discardId={null} waits={[]} />{/if}
  </section>
{:else if ready}
  <section class="panel" aria-label={t(ui.waitingFor)}>
    {#if isDeclaringRiichi && selected && !isPlain}
      <p class="next">
        <RichText text={fill(ui.riichiThrow, { tile: `{${codeOf(selected)}}` })} />
      </p>
    {/if}
    <p>
      {t(selected ? ui.waitsAfterDiscard : ui.waitingFor)}
      <strong>({t(ui.tilesLeft, { n: totalLeft(ready.waits) })})</strong>
      {#if ready.isFuriten}<TermPopover id="furiten" />{/if}
    </p>
    <ul>
      {#each ready.waits as { type, left } (type)}
        <li><Tile tile={type} /> <span>× {left}</span></li>
      {/each}
    </ul>
    {#if needsOutlook}
      <YakuOutlook {view} discardId={selected?.id ?? view.drawnId} waits={ready.waits} />
    {/if}
  </section>
{:else if needsOutlook}
  <section class="panel" aria-label="Yaku">
    <YakuOutlook {view} discardId={selected?.id ?? null} waits={[]} />
  </section>
{/if}

<style>
  .panel {
    --tile-scale: 0.8;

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

  .next {
    font-weight: 700;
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

  .choices li {
    gap: 0.5rem;
    font-weight: 400;
  }

  .facts {
    display: grid;
    justify-items: start;
  }

  button {
    display: flex;
    padding: 0;
    border: 0;
    border-radius: 0.3rem;
    background: none;
    cursor: pointer;
  }
</style>
