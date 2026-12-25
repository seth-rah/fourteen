<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { scrollIntoReach } from '../../app/scrolling';
  import { ui } from '../../content/ui';
  import { bestArrangement } from '../../engine/arrangement';
  import type { TileCode } from '../../engine/tiles';
  import BlockExercise from '../../ui/BlockExercise.svelte';
  import WinBreakdown from '../../ui/WinBreakdown.svelte';
  import type { Card } from './card';
  import QuestionCard from './QuestionCard.svelte';

  interface Props {
    card: Card;
    /** Called when the player moves on, with whether the answer was right. */
    onnext: (isRight: boolean) => void;
  }

  let { card, onnext }: Props = $props();

  let isRight = $state<boolean | null>(null);

  const goalFor = (tiles: TileCode[]) =>
    bestArrangement(tiles).missing === 1 ? ui.oneBlockUnfinished : ui.twoBlocksUnfinished;
</script>

<section>
  {#if 'blocks' in card}
    <p class="goal">{t(goalFor(card.blocks))}</p>
    <BlockExercise tiles={card.blocks} onsolved={(right) => (isRight = right)} />
  {:else}
    <QuestionCard {card} onanswer={(right) => (isRight = right)} />
  {/if}
  {#if isRight !== null}
    {@const answer = isRight}
    {#if !answer}<p>{t(ui.comesBack)}</p>{/if}
    <button
      class="button primary"
      type="button"
      onclick={() => onnext(answer)}
      {@attach scrollIntoReach}
    >
      {t(ui.continue)}
    </button>
    {#if 'win' in card && card.win}<WinBreakdown result={card.win} />{/if}
  {/if}
</section>

<style>
  section {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
    justify-items: center;
    padding-block: 1.25rem;
  }

  p {
    margin: 0;
    font-weight: 600;
  }

  .goal {
    max-width: 38rem;
    text-align: center;
  }

  .button {
    min-width: 12rem;
  }

  section :global(.breakdown) {
    width: 100%;
  }
</style>
