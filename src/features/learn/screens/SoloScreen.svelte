<script module lang="ts">
  /** Stays as the player left it from one hand to the next. */
  let showsBlocks = $state(false);
</script>

<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../../../app/language.svelte';
  import { randomSeed } from '../../../app/seed';
  import { fill } from '../../../content/fill';
  import { houseLines, houseParts, tileBlocks, type GoalKind } from '../../../content/handBlocks';
  import type { Text } from '../../../content/types';
  import { ui } from '../../../content/ui';
  import { blockShape, partsOfCompleteHand } from '../../../engine/shape';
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
  import { soloBlocks } from '../../../engine/soloBlocks';
  import { codeOf, type Tile, type TileCode } from '../../../engine/tiles';
  import type { SoloScreen } from '../../../tracks/types';
  import CaptionedTile from '../../../ui/CaptionedTile.svelte';
  import Hand from '../../../ui/Hand.svelte';
  import PlayableHand, { type HandPart } from '../../../ui/PlayableHand.svelte';
  import RichText from '../../../ui/RichText.svelte';
  import { useTileSkin } from '../../../ui/tileSkin';
  import WinBreakdown from '../../../ui/WinBreakdown.svelte';

  let { screen, onsolved }: { screen: SoloScreen; onsolved: () => void } = $props();

  const LOCKED_DISCARD_DELAY = 700;
  const DRAW_TIME = 700;
  const LOOK_TIME = 1400;
  const FULL_HAND = 14;

  let game = $state.raw(startSolo({ ...untrack(() => screen.setup), seed: randomSeed() }));
  let warning = $state<{ tileId: number; setback: Setback } | null>(null);
  let hintId = $state<number | null>(null);
  let selectedId = $state<number | null>(null);
  let declares = $state(false);
  /** The short moment between a discard and the next tile. */
  let isDrawing = $state(false);
  let hasSeenWin = $state(false);

  const themed = useTileSkin();
  const lines = $derived(themed.skin ? { ...ui, ...houseLines } : ui);
  const blockTexts = $derived(themed.skin ? houseParts : tileBlocks);
  const setbackTexts = $derived<Record<Setback, Text>>({
    'forgets-riichi': lines.forgotRiichi,
    'loses-yaku': lines.losesYaku,
    'breaks-block': lines.breaksBlock,
    'step-back': lines.stepBack,
  });

  const isWon = $derived(isSoloWon(game));
  const isUnfinishedGoal = $derived(isFinished(game) && !isWon);
  const away = $derived(tilesAway(game));
  const canRiichi = $derived(
    !isWon && !isDrawing && game.hand.some(({ id }) => canDeclareRiichi(game, id)),
  );
  const mustDeclare = $derived(canRiichi && !declares && screen.setup.goal === 'riichi');
  const help = $derived.by(() => {
    if (mustDeclare) return lines.declareRiichiNow;
    return selectedId === null ? lines.tapToSelect : lines.tapAgain;
  });
  const blocks = $derived(isWon ? partsOfCompleteHand(game.hand.map(codeOf)) : null);
  const result = $derived(isWon && screen.explainWin ? soloResult(game) : null);
  const drawn = $derived(codeOf(game.hand.find(({ id }) => id === game.drawnId)!));
  const drawnBlock = $derived(blocks?.findIndex((block) => block.includes(drawn)));
  const story = $derived.by(() => {
    const about = (text: Text, tile: TileCode) => fill(text, { tile: `{${tile}}` });
    if (isDrawing) return about(lines.soloDrawing, codeOf(game.river.at(-1)!));
    return about(isWon ? lines.soloWon : lines.soloDrew, drawn);
  });

  const betterDiscard = $derived.by(() => {
    const better = game.hand.find(({ id }) => id === hintId);
    return better && fill(ui.betterDiscard, { tile: `{${codeOf(better)}}` });
  });

  const sorted = $derived(showsBlocks && !isWon ? soloBlocks(game, { isDrawing }) : null);

  const parts = $derived.by((): HandPart[] | undefined => {
    if (!sorted) return undefined;
    const { finished, unfinished, loose } = sorted;
    const { kinds, looseTile, looseTiles } = blockTexts;
    const nameOf = (block: Tile[]) => t(kinds[blockShape(block.map(codeOf))!]);
    return [
      ...finished.map((tiles) => ({ kind: 'finished' as const, label: nameOf(tiles), tiles })),
      ...unfinished.map((tiles) => ({
        kind: 'unfinished' as const,
        label: t(blockTexts.unfinished),
        tiles,
      })),
      ...(loose.length > 0
        ? [
            {
              kind: 'loose' as const,
              label: t(loose.length === 1 ? looseTile : looseTiles),
              tiles: loose,
            },
          ]
        : []),
    ];
  });

  const goalKind = $derived.by((): GoalKind => {
    const { size, goal, riichiAllowed } = screen.setup;
    if (goal === 'riichi' || riichiAllowed) return 'riichi';
    return size === FULL_HAND ? 'full' : 'mini';
  });
  /** What to build next, as long as the line above the hand does not already say what happens. */
  const nextGoal = $derived.by(() => {
    if (!sorted || game.riichi || isUnfinishedGoal) return null;
    if (sorted.needsOnlyPair) return blockTexts.readyForPair;
    if (sorted.isReady) return blockTexts.ready[goalKind];
    const needed = sorted.total - 1;
    return fill(blockTexts.aim[needed === 1 ? 'single' : goalKind], { n: needed });
  });

  const isAllowed = (id: number) => {
    if (game.riichi) return id === game.drawnId;
    return !declares || canDeclareRiichi(game, id);
  };

  function discard(tileId: number) {
    game = discardSolo(game, tileId, { riichi: declares });
    isDrawing = true;
    warning = null;
    hintId = null;
    selectedId = null;
    declares = false;
  }

  function tryDiscard(tileId: number) {
    const setback = declares || game.riichi ? null : setbackOf(game, tileId);
    if (!setback) return discard(tileId);
    warning = { tileId, setback };
    if (setback !== 'forgets-riichi') hintId = bestDiscard(game).id;
  }

  function declareWith(tileId: number) {
    declares = true;
    selectedId = tileId;
    warning = null;
  }

  $effect(() => {
    if (!isDrawing) return;
    const timer = setTimeout(() => (isDrawing = false), DRAW_TIME);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    if (!isWon || isDrawing || hasSeenWin) return;
    const timer = setTimeout(() => {
      hasSeenWin = true;
      onsolved();
    }, LOOK_TIME);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    if (!game.riichi || isWon || isDrawing) return;
    const timer = setTimeout(() => discard(game.drawnId), LOCKED_DISCARD_DELAY);
    return () => clearTimeout(timer);
  });
</script>

{#snippet whatHappened()}
  <p class="story" role="status" aria-label={t(ui.soloStory)}><RichText text={story} /></p>
{/snippet}

<div class="solo">
  {#if hasSeenWin}
    <p class="done" role="status">{t(ui.handComplete)}</p>
    {@render whatHappened()}
    {#if result}
      <WinBreakdown {result} beforeCalls />
    {:else if blocks}
      <div class="blocks">
        {#each blocks as block, index (index)}
          {@const drawnIndex = index === drawnBlock ? block.indexOf(drawn) : -1}
          <div class="block">
            {#each block as tile, position (position)}
              {@const isDrawn = position === drawnIndex}
              <CaptionedTile
                {tile}
                state={isDrawn ? 'highlight' : 'normal'}
                caption={isDrawn ? t(ui.drawn) : undefined}
              />
            {/each}
          </div>
        {/each}
      </div>
    {/if}
  {:else}
    <div class="river" role="group" aria-label={t(ui.discards)}>
      <Hand tiles={game.river.map(codeOf)} />
    </div>
    {@render whatHappened()}
    <p class="away" class:unknown={isDrawing || isWon} role="status">
      {#if game.riichi}
        {t(lines.riichiWaiting)}
      {:else if isUnfinishedGoal}
        {t(lines.completeWithoutYaku)}
      {:else if away === 0}
        {t(lines.oneTileAway)}
      {:else}
        {t(lines.tilesAway, { n: away + 1 })}
      {/if}
    </p>
    {#if sorted}
      <p class="count" role="status">
        <RichText
          text={fill(blockTexts.count, { n: sorted.finished.length, total: sorted.total })}
        />
      </p>
    {/if}
    <PlayableHand
      label={t(ui.yourHand)}
      tiles={isDrawing ? game.hand.filter(({ id }) => id !== game.drawnId) : game.hand}
      {parts}
      drawnId={game.drawnId}
      awaitsDraw={isDrawing}
      bind:selectedId
      allowed={isAllowed}
      highlightedIds={isWon ? [game.drawnId] : hintId === null ? [] : [hintId]}
      disabled={warning !== null || game.riichi || isDrawing || isWon}
      ondiscard={tryDiscard}
    />
    {#if sorted && nextGoal}
      <div class="goal" class:unknown={isDrawing}>
        <p><RichText text={nextGoal} /></p>
        {#if sorted.hasSparePair}<p><RichText text={blockTexts.sparePair} /></p>{/if}
      </div>
    {/if}
    {#if warning}
      {@const { tileId, setback } = warning}
      <div class="warning" role="alert">
        <p>
          {t(setbackTexts[setback])}
          {#if setback !== 'forgets-riichi' && betterDiscard}<RichText text={betterDiscard} />{/if}
        </p>
        {#if setback === 'forgets-riichi'}
          <button class="button primary" type="button" onclick={() => declareWith(tileId)}>
            Riichi
          </button>
        {:else}
          <button class="button primary" type="button" onclick={() => (warning = null)}>
            {t(lines.takeBack)}
          </button>
          <button class="button" type="button" onclick={() => discard(tileId)}>
            {t(ui.discardAnyway)}
          </button>
        {/if}
      </div>
    {:else if !game.riichi && !isWon}
      <p class="help" class:urgent={mustDeclare}>{t(help)}</p>
      <div class="actions">
        <button class="button" type="button" onclick={() => (showsBlocks = !showsBlocks)}>
          {t(showsBlocks ? blockTexts.hide : blockTexts.show)}
        </button>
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
        {#if !declares}
          <button class="button" type="button" onclick={() => (hintId = bestDiscard(game).id)}>
            {t(ui.hint)}
          </button>
        {/if}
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
    text-wrap: balance;
  }

  .done,
  .away {
    font-weight: 700;
  }

  .done {
    font-size: 1.3rem;
  }

  .unknown {
    visibility: hidden;
  }

  .story {
    font-size: 1.1rem;
    text-align: center;
  }

  .river {
    min-height: calc(var(--hand-tile) * 1.36);
    opacity: 0.75;
  }

  .blocks {
    display: flex;
    flex-wrap: wrap;
    gap: 1.4rem 0.9rem;
    justify-content: center;
    padding-bottom: 1.1rem;
  }

  .block {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
    justify-content: center;
  }

  .goal {
    display: grid;
    gap: 0.5rem;
    max-width: 38rem;
    text-align: center;
  }

  .help {
    text-align: center;
    color: var(--muted);
  }

  .urgent {
    color: inherit;
    font-weight: 700;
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
