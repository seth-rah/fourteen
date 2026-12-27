<script module lang="ts">
  /** Stays as the player left it from one hand to the next. */
  let showsBlocks = $state(true);
</script>

<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../../../app/language.svelte';
  import { watchWhetherInView } from '../../../app/scrolling';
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
  import { hiddenWins, soloBlocks, soloWins, type SoloBlocks } from '../../../engine/soloBlocks';
  import type { WinningSplit } from '../../../engine/arrangement';
  import { codeOf, formatTiles, typeOf, type TileCode } from '../../../engine/tiles';
  import type { SoloScreen } from '../../../tracks/types';
  import CaptionedTile from '../../../ui/CaptionedTile.svelte';
  import { glideWhenChanged } from '../../../ui/glide.svelte';
  import PlayableHand, { type HandPart } from '../../../ui/PlayableHand.svelte';
  import RichText from '../../../ui/RichText.svelte';
  import Tile from '../../../ui/Tile.svelte';
  import { useTileSkin } from '../../../ui/tileSkin';
  import WinBreakdown from '../../../ui/WinBreakdown.svelte';

  let { screen, onsolved }: { screen: SoloScreen; onsolved: () => void } = $props();

  const LOCKED_DISCARD_DELAY = 700;
  type Phase = 'dealt' | 'waiting' | 'arriving' | 'settled';

  const UNSORTED_TIME = 1500;
  const DRAW_TIME = 500;
  /** After declaring Riichi there is nothing left to do but read what the hand waits for. */
  const READ_TIME = 3000;
  const ARRIVE_TIME = 700;
  const LOOK_TIME = 1400;
  /** Long enough to see the winning tile join its block, and then the finished hand. */
  const BLOCKS_LOOK_TIME = 2700;
  /** Slow enough to follow each tile into its block. */
  const SORT_TRAVEL_TIME = 700;
  /** The discard has to lie in its place before the next tile appears. */
  const DISCARD_TRAVEL_TIME = 400;
  const FULL_HAND = 14;

  let game = $state.raw(startSolo({ ...untrack(() => screen.setup), seed: randomSeed() }));
  let warning = $state<{ tileId: number; setback: Setback } | null>(null);
  let hintId = $state<number | null>(null);
  let selectedId = $state<number | null>(null);
  let declares = $state(false);
  /**
   * A new hand is first seen without its blocks. After a discard, the next tile is on its way, then
   * stands on the right, then is in its place.
   */
  let phase = $state<Phase>(showsBlocks ? 'dealt' : 'settled');
  /** Nobody would see the blocks form while a part of the hand is off the screen. */
  let isHandInView = $state(false);
  let hasJustDeclared = $state(false);
  let hasSeenWin = $state(false);
  /** The winning tile, if it fitted none of the unfinished blocks on screen. */
  let hiddenWin = $state.raw<WinningSplit>();
  let blocksNow = $state.raw(untrack(() => soloBlocks(game)));
  let solo = $state<HTMLElement>();

  const themed = useTileSkin();
  const isSettled = $derived(phase === 'settled');
  const canHurry = $derived(phase === 'dealt' || (phase === 'arriving' && !game.riichi));
  const lines = $derived(themed.skin ? { ...ui, ...houseLines } : ui);
  const blockTexts = $derived(themed.skin ? houseParts : tileBlocks);
  const setbackTexts = $derived<Record<Setback, Text>>({
    'forgets-riichi': lines.forgotRiichi,
    'loses-yaku': lines.losesYaku,
    'breaks-block': lines.breaksBlock,
    'step-back': lines.stepBack,
  });

  /** Nothing on screen may tell what the next tile is before it is there. */
  const isWon = $derived(phase !== 'waiting' && isSoloWon(game));
  const isUnfinishedGoal = $derived(isSettled && isFinished(game) && !isWon);
  const away = $derived(tilesAway(game));
  const canRiichi = $derived(
    !isWon && isSettled && game.hand.some(({ id }) => canDeclareRiichi(game, id)),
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
    if (phase === 'waiting') return about(lines.soloDrawing, codeOf(game.river.at(-1)!));
    return about(isWon ? lines.soloWon : lines.soloDrew, drawn);
  });

  const betterDiscard = $derived.by(() => {
    const better = game.hand.find(({ id }) => id === hintId);
    return better && fill(ui.betterDiscard, { tile: `{${codeOf(better)}}` });
  });

  const parts = $derived.by((): HandPart[] | undefined => {
    if (!showsBlocks || phase === 'dealt') return undefined;
    const { blocks, loose } = blocksNow;
    const { kinds, unfinished, looseTile, looseTiles } = blockTexts;
    const inBlocks = blocks.map(({ id, tiles, isFinished }): HandPart => {
      const name = isFinished ? kinds[blockShape(tiles.map(codeOf))!] : unfinished;
      return { id, tiles, kind: isFinished ? 'finished' : 'unfinished', label: t(name) };
    });
    if (loose.length === 0) return inBlocks;
    const label = t(loose.length === 1 ? looseTile : looseTiles);
    return [...inBlocks, { id: 'loose', tiles: loose, kind: 'loose', label }];
  });
  const finishedCount = $derived(blocksNow.blocks.filter(({ isFinished }) => isFinished).length);

  const goalKind = $derived.by((): GoalKind => {
    const { size, goal, riichiAllowed } = screen.setup;
    if (goal === 'riichi' || riichiAllowed) return 'riichi';
    return size === FULL_HAND ? 'full' : 'mini';
  });
  const goalOf = ({ needsOnlyPair, isReady, total }: SoloBlocks): Text => {
    if (needsOnlyPair) return blockTexts.readyForPair;
    if (isReady) return blockTexts.ready[goalKind];
    const needed = total - 1;
    return fill(blockTexts.aim[needed === 1 ? 'single' : goalKind], { n: needed });
  };
  const aboutBlocks = ({ blocks, total, hasTooMany, hasSparePair }: SoloBlocks): Text | null => {
    if (hasTooMany) return fill(blockTexts.tooMany, { n: blocks.length, total });
    return hasSparePair ? blockTexts.sparePair : null;
  };

  const marker = (codes: TileCode[]) => `{${formatTiles(codes)}}`;
  /** What finishes a hand that is in tenpai, also where the blocks on screen do not show it. */
  function aboutWins(wins: WinningSplit[]): Text[] {
    const tiles = wins.map(({ tile }) => marker([tile])).join(' ');
    const hidden = hiddenWins(blocksNow, wins).map(({ tile, blocks }) =>
      fill(ui.winningSplit, { tile: marker([tile]), blocks: blocks.map(marker).join(' ') }),
    );
    return [
      fill(wins.length === 1 ? blockTexts.oneWin : blockTexts.manyWins, { tiles }),
      ...(hidden.length > 0 ? [blockTexts.otherSplit, ...hidden] : []),
    ];
  }

  function describeGoal(): Text[] {
    const isDrawnUseless = blocksNow.loose.some(({ id }) => id === game.drawnId);
    const wins = game.riichi || isDrawnUseless ? soloWins(game) : [];
    if (wins.length > 0) return aboutWins(wins);
    const remark = aboutBlocks(blocksNow);
    return [goalOf(blocksNow), ...(remark ? [remark] : [])];
  }
  /** Keeps its last text, and with it its room, while a tile is on its way. */
  let goalLines = $state.raw(untrack(describeGoal));
  const hidesGoal = $derived(isWon || isUnfinishedGoal || (!isSettled && !game.riichi));

  const isAllowed = (id: number) => {
    if (game.riichi) return id === game.drawnId;
    return !declares || canDeclareRiichi(game, id);
  };

  function discard(tileId: number) {
    game = discardSolo(game, tileId, { riichi: declares });
    phase = 'waiting';
    hasJustDeclared = declares;
    blocksNow = soloBlocks(game, { withDrawn: false, before: blocksNow });
    if (game.riichi) goalLines = describeGoal();
    warning = null;
    hintId = null;
    selectedId = null;
    declares = false;
  }

  function settle() {
    phase = 'settled';
    if (isWon) {
      const type = typeOf(drawn);
      hiddenWin = hiddenWins(blocksNow, soloWins(game)).find(({ tile }) => tile === type);
    }
    blocksNow = soloBlocks(game, { before: blocksNow });
    if (!isWon) goalLines = describeGoal();
  }

  function toggleBlocks() {
    if (phase === 'dealt') settle();
    else showsBlocks = !showsBlocks;
  }

  /** Points at the best discard and shows the blocks that speak for it. */
  function advise() {
    if (phase === 'waiting') return;
    settle();
    const around = bestDiscard(game);
    hintId = around.id;
    blocksNow = soloBlocks(game, { before: blocksNow, around });
    goalLines = describeGoal();
  }

  function tryDiscard(tileId: number) {
    const setback = declares || game.riichi ? null : setbackOf(game, tileId);
    if (!setback) return discard(tileId);
    warning = { tileId, setback };
    if (setback !== 'forgets-riichi') advise();
  }

  function declareWith(tileId: number) {
    declares = true;
    selectedId = tileId;
    warning = null;
  }

  function nextStep(current: Exclude<Phase, 'settled'>) {
    if (current === 'dealt') return { delay: UNSORTED_TIME, goOn: settle };
    if (current === 'arriving') return { delay: ARRIVE_TIME, goOn: settle };
    const landsLater = showsBlocks && (!game.riichi || isSoloWon(game));
    return {
      delay: hasJustDeclared && showsBlocks ? READ_TIME : DRAW_TIME,
      goOn: landsLater ? () => (phase = 'arriving') : settle,
    };
  }

  $effect(() => {
    if (phase === 'settled' || (phase === 'dealt' && !isHandInView)) return;
    const { delay, goOn } = nextStep(phase);
    const timer = setTimeout(goOn, delay);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    if (!isWon || !isSettled || hasSeenWin) return;
    const timer = setTimeout(
      () => {
        hasSeenWin = true;
        onsolved();
      },
      showsBlocks ? BLOCKS_LOOK_TIME : LOOK_TIME,
    );
    return () => clearTimeout(timer);
  });

  $effect(() => {
    if (!game.riichi || isWon || !isSettled) return;
    const timer = setTimeout(() => discard(game.drawnId), LOCKED_DISCARD_DELAY);
    return () => clearTimeout(timer);
  });

  glideWhenChanged(
    () => solo,
    () => [blocksNow, phase, parts],
    () => (phase === 'waiting' ? DISCARD_TRAVEL_TIME : SORT_TRAVEL_TIME),
  );
</script>

{#snippet whatHappened()}
  <p class="story" role="status" aria-label={t(ui.soloStory)}>
    <span><RichText text={story} /></span>
  </p>
{/snippet}

<div class="solo" bind:this={solo}>
  {#if hasSeenWin}
    <p class="done" role="status">{t(ui.handComplete)}</p>
    {@render whatHappened()}
    {#if hiddenWin && showsBlocks}
      {@const { tile, blocks: split } = hiddenWin}
      <p class="split">
        <RichText
          text={fill(blockTexts.wonByOtherSplit, {
            tile: marker([tile]),
            blocks: split.map(marker).join(' '),
          })}
        />
      </p>
    {/if}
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
    <ul class="river" aria-label={t(ui.discards)}>
      {#each game.river as tile (tile.id)}
        <li data-glide={tile.id}><Tile tile={codeOf(tile)} /></li>
      {/each}
    </ul>
    {@render whatHappened()}
    <p class="away" class:unknown={!isSettled || isWon} role="status">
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
    {#if showsBlocks}
      <p class:unknown={!parts} role="status">
        <RichText text={fill(blockTexts.count, { n: finishedCount, total: blocksNow.total })} />
      </p>
    {/if}
    <div {@attach watchWhetherInView((isInView) => (isHandInView = isInView))}>
      <PlayableHand
        label={t(ui.yourHand)}
        tiles={phase === 'waiting' ? game.hand.filter(({ id }) => id !== game.drawnId) : game.hand}
        {parts}
        drawnId={game.drawnId}
        labelsDrawn
        awaitsDraw={phase === 'waiting'}
        bind:selectedId
        allowed={isAllowed}
        highlightedIds={isWon && isSettled ? [game.drawnId] : hintId === null ? [] : [hintId]}
        disabled={warning !== null || game.riichi || !isSettled || isWon}
        onhurry={canHurry ? settle : undefined}
        ondiscard={tryDiscard}
      />
    </div>
    {#if showsBlocks}
      <div class="goal" class:unknown={hidesGoal}>
        {#each goalLines as line, index (index)}<p><RichText text={line} /></p>{/each}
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
    {:else}
      {@const isOver = game.riichi || isWon}
      <p class="help" class:unknown={isOver} class:urgent={mustDeclare}>{t(help)}</p>
      <div class="actions" class:unknown={isOver}>
        <button class="button" type="button" onclick={toggleBlocks}>
          {t(parts ? blockTexts.hide : blockTexts.show)}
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
          <button class="button" type="button" onclick={advise}>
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
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
    justify-content: center;
    min-height: calc(var(--hand-tile) * 1.36);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .river li {
    position: relative;
    display: flex;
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
  }

  .goal,
  .split {
    max-width: 38rem;
    text-align: center;
  }

  .help {
    text-align: center;
    color: var(--muted);
  }

  @media (max-width: 32rem) {
    .story {
      display: grid;
      place-items: center;
      min-height: calc(var(--hand-tile) * 1.36 + 1.85em);
    }

    .help {
      min-height: 2lh;
    }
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
