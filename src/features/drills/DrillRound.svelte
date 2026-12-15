<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { randomSeed } from '../../app/seed';
  import { recordDrillScore } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import { createRng } from '../../engine/rng';
  import type { Card } from './card';
  import { CARDS_PER_ROUND, type Drill } from './drills';
  import DrillCard from './DrillCard.svelte';

  let { drill }: { drill: Drill } = $props();

  function dealCards(): Card[] {
    const rng = createRng(randomSeed());
    return Array.from({ length: CARDS_PER_ROUND }, (_, index) =>
      drill.makeCard(rng, index >= CARDS_PER_ROUND / 2),
    );
  }

  /** Missed cards are added again at the end. */
  let cards = $state.raw(untrack(dealCards));
  let position = $state(0);
  let score = $state(0);

  const card = $derived(cards[position]);
  const isRepeat = $derived(position >= CARDS_PER_ROUND);

  function next(isRight: boolean) {
    if (!isRight) cards = [...cards, card!];
    else if (!isRepeat) score++;
    position++;
    if (position === cards.length) recordDrillScore(drill.id, score);
  }

  function restart() {
    cards = dealCards();
    position = 0;
    score = 0;
  }
</script>

<p class="back"><a href={linkTo('drills')}>← {t(ui.drills)}</a></p>
<h1>{t(drill.title)}</h1>
<progress max={cards.length} value={position} aria-label={t(ui.roundProgress)}></progress>

{#if card}
  {#if isRepeat}<p class="repeat">{t(ui.onceMore)}</p>{/if}
  {#key position}<DrillCard {card} onnext={next} />{/key}
{:else}
  <section>
    <p role="status">
      <strong>{t(ui.drillResult, { score, total: CARDS_PER_ROUND })}</strong>
    </p>
    <button class="button primary" type="button" onclick={restart}>{t(ui.nextRound)}</button>
    <a class="button" href={linkTo('drills')}>{t(ui.allDrills)}</a>
  </section>
{/if}

<style>
  .back {
    margin: 0.5rem 0;
  }

  h1 {
    margin: 0 0 0.6rem;
    font-size: 1.5rem;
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
