<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { randomSeed } from '../../app/seed';
  import { showFromTop } from '../../app/scrolling';
  import { recordDrillScore, settings } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import WorkInProgressTag from '../../ui/WorkInProgressTag.svelte';
  import { createRng } from '../../engine/rng';
  import RichText from '../../ui/RichText.svelte';
  import type { Card } from './card';
  import type { Drill } from './drills';
  import DrillCard from './DrillCard.svelte';
  import { dealRound } from './round';
  import TileKindChoice from './TileKindChoice.svelte';

  let { drill }: { drill: Drill } = $props();

  const dealCards = (): Card[] => dealRound(drill, createRng(randomSeed()), settings.readingKinds);

  /** Missed cards are added again at the end. */
  let cards = $state.raw(untrack(dealCards));
  let position = $state(0);
  let score = $state(0);
  let round = $state(0);

  let isChoosing = $state(untrack(() => drill.hasTileChoice === true));

  const card = $derived(cards[position]);
  const isRepeat = $derived(position >= drill.cards);

  function next(isRight: boolean) {
    if (!isRight) cards = [...cards, card!];
    else if (!isRepeat) score++;
    position++;
    if (position === cards.length) recordDrillScore(drill.id, score);
  }

  const startAfresh = (element: HTMLElement) => {
    if (round > 0 || position > 0) showFromTop(element);
  };

  function restart() {
    cards = dealCards();
    position = 0;
    score = 0;
    round++;
    isChoosing = false;
  }
</script>

<p class="back"><a href={linkTo('drills')}>← {t(ui.drills)}</a></p>
<div class="title">
  <h1>{t(drill.title)}</h1>
  <WorkInProgressTag />
</div>
{#if drill.note}<p class="note"><RichText text={drill.note} /></p>{/if}
{#if !isChoosing}
  <progress max={cards.length} value={position} aria-label={t(ui.roundProgress)}></progress>
{/if}

{#if isChoosing}
  <section>
    <TileKindChoice />
    <button class="button primary" type="button" onclick={restart}>{t(ui.startGame)}</button>
  </section>
{:else if card}
  {#if isRepeat}<p class="repeat">{t(ui.onceMore)}</p>{/if}
  {#key `${round}-${position}`}
    <div tabindex="-1" {@attach startAfresh}><DrillCard {card} onnext={next} /></div>
  {/key}
{:else}
  <section tabindex="-1" {@attach startAfresh}>
    <p role="status">
      <strong>{t(ui.drillResult, { score, total: drill.cards })}</strong>
    </p>
    <button class="button primary" type="button" onclick={restart}>{t(ui.nextRound)}</button>
    {#if drill.hasTileChoice}
      <button class="button" type="button" onclick={() => (isChoosing = true)}>
        {t(ui.otherTiles)}
      </button>
    {/if}
    <a class="button" href={linkTo('drills')}>{t(ui.allDrills)}</a>
  </section>
{/if}

<style>
  .back {
    margin: 0.5rem 0;
  }

  .title {
    display: flex;
    flex-wrap: wrap;
    gap: 0.2rem 0.7rem;
    align-items: center;
    margin-bottom: 0.6rem;
  }

  h1 {
    margin: 0;
    font-size: 1.5rem;
  }

  .note {
    max-width: 44rem;
    margin: 0 0 0.8rem;
  }

  progress {
    width: 100%;
    height: 0.5rem;
    accent-color: var(--accent);
  }

  .repeat {
    margin: 0.75rem 0 0;
    color: var(--muted);
    text-align: center;
  }

  section {
    display: grid;
    gap: 1rem;
    justify-items: center;
    padding-block: 2rem;
    font-size: 1.25rem;
  }
</style>
