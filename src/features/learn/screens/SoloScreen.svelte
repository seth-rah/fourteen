<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../../../app/language.svelte';
  import { randomSeed } from '../../../app/seed';
  import { ui } from '../../../content/ui';
  import { splitIntoBlocks } from '../../../engine/shape';
  import {
    bestDiscard,
    canDeclareRiichi,
    discardSolo,
    isFinished,
    isSoloWon,
    setbackOf,
    soloResult,
    startSolo,
    tilesAway,
    type Setback,
  } from '../../../engine/solo';
  import { codeOf } from '../../../engine/tiles';
  import type { SoloScreen } from '../../../tracks/types';
  import Hand from '../../../ui/Hand.svelte';
  import PlayableHand from '../../../ui/PlayableHand.svelte';
  import WinBreakdown from '../../../ui/WinBreakdown.svelte';

  let { screen, onsolved }: { screen: SoloScreen; onsolved: () => void } = $props();

  const LOCKED_DISCARD_DELAY = 700;
  const SETBACK_TEXTS = {
    'loses-yaku': ui.losesYaku,
    'breaks-block': ui.breaksBlock,
    'step-back': ui.stepBack,
  } satisfies Record<Setback, unknown>;

  let game = $state.raw(startSolo({ ...untrack(() => screen.setup), seed: randomSeed() }));
  let warning = $state<{ tileId: number; setback: Setback } | null>(null);
  let hintId = $state<number | null>(null);
  let selectedId = $state<number | null>(null);
  let declares = $state(false);

  const isWon = $derived(isSoloWon(game));
  const isUnfinishedGoal = $derived(isFinished(game) && !isWon);
  const away = $derived(tilesAway(game));
  const canRiichi = $derived(!isWon && game.hand.some(({ id }) => canDeclareRiichi(game, id)));
  const blocks = $derived(isWon ? splitIntoBlocks(game.hand.map(codeOf)) : null);
  const result = $derived(isWon && screen.explainWin ? soloResult(game) : null);

  const isAllowed = (id: number) => {
    if (game.riichi) return id === game.drawnId;
    return !declares || canDeclareRiichi(game, id);
  };

  function discard(tileId: number) {
    game = discardSolo(game, tileId, { riichi: declares });
    warning = null;
    hintId = null;
    selectedId = null;
    declares = false;
  }

  function tryDiscard(tileId: number) {
    const setback = declares || game.riichi ? null : setbackOf(game, tileId);
    if (setback) warning = { tileId, setback };
    else discard(tileId);
  }

  $effect(() => {
    if (isWon) onsolved();
  });

  $effect(() => {
    if (!game.riichi || isWon) return;
    const timer = setTimeout(() => discard(game.drawnId), LOCKED_DISCARD_DELAY);
    return () => clearTimeout(timer);
  });
</script>

<div class="solo">
  {#if isWon}
    <p class="done" role="status">{t(ui.handComplete)}</p>
    {#if result}
      <WinBreakdown {result} beforeCalls />
    {:else if blocks}
      <div class="blocks">
        {#each blocks as block, index (index)}
          <Hand tiles={block} stateOf={() => 'highlight'} />
        {/each}
      </div>
    {/if}
  {:else}
    <div class="river" role="group" aria-label={t(ui.discards)}>
      <Hand tiles={game.river.map(codeOf)} />
    </div>
    <p class="away" role="status">
      {#if game.riichi}
        {t(ui.riichiWaiting)}
      {:else if isUnfinishedGoal}
        {t(ui.completeWithoutYaku)}
      {:else if away === 0}
        {t(ui.oneTileAway)}
      {:else}
        {t(ui.tilesAway, { n: away + 1 })}
      {/if}
    </p>
    <PlayableHand
      label={t(ui.yourHand)}
      tiles={game.hand}
      drawnId={game.drawnId}
      bind:selectedId
      allowed={isAllowed}
      highlightedId={hintId}
      disabled={warning !== null || game.riichi}
      ondiscard={tryDiscard}
    />
    {#if warning}
      {@const { tileId, setback } = warning}
      <div class="warning" role="alert">
        <p>{t(SETBACK_TEXTS[setback])}</p>
        <button class="button primary" type="button" onclick={() => (warning = null)}>
          {t(ui.takeBack)}
        </button>
        <button class="button" type="button" onclick={() => discard(tileId)}>
          {t(ui.discardAnyway)}
        </button>
      </div>
    {:else if !game.riichi}
      <p class="help">{t(selectedId === null ? ui.tapToSelect : ui.tapAgain)}</p>
      <div class="actions">
        {#if canRiichi}
          <button
            class="button"
            class:primary={declares}
            type="button"
            aria-pressed={declares}
            onclick={() => (declares = !declares)}
          >
            Riichi
          </button>
        {/if}
        <button class="button" type="button" onclick={() => (hintId = bestDiscard(game).id)}>
          {t(ui.hint)}
        </button>
      </div>
    {/if}
  {/if}
</div>

<style>
  .solo {
    display: grid;
    gap: 0.75rem;
    justify-items: center;
    width: 100%;
  }

  .solo :global(.breakdown) {
    width: 100%;
  }

  p {
    margin: 0;
  }

  .done,
  .away {
    font-weight: 700;
  }

  .done {
    font-size: 1.3rem;
  }

  .river {
    --tile-width: 1.6rem;
    min-height: 2.4rem;
    opacity: 0.75;
  }

  .blocks {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    justify-content: center;
  }

  .help {
    color: var(--muted);
  }

  .actions,
  .warning {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    align-items: center;
    justify-content: center;
  }

  .warning p {
    width: 100%;
    text-align: center;
  }
</style>
