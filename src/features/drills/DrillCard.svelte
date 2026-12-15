<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { randomSeed } from '../../app/seed';
  import { ui } from '../../content/ui';
  import { createRng, shuffle } from '../../engine/rng';
  import Question from '../../ui/Question.svelte';
  import TileRows from '../../ui/TileRows.svelte';
  import WinBreakdown from '../../ui/WinBreakdown.svelte';
  import type { Card } from './card';
  import WinSituation from './WinSituation.svelte';

  interface Props {
    card: Card;
    /** Called when the player moves on, with whether the answer was right. */
    onnext: (isRight: boolean) => void;
  }

  let { card, onnext }: Props = $props();

  const order = shuffle(createRng(randomSeed()), [0, 1, 2]);
  const options = $derived(order.map((index) => card.options[index]!));

  let isRight = $state<boolean | null>(null);
</script>

<section>
  <h2>{t(card.question)}</h2>
  {#if card.win}<WinSituation input={card.win.input} />{/if}
  {#if card.tiles}<TileRows rows={card.tiles} marks={card.marks} />{/if}
  <Question
    {options}
    correct={order.indexOf(0)}
    why={card.why}
    marks={card.marks}
    onanswer={(right) => (isRight = right)}
  />
  {#if isRight !== null}
    {@const answer = isRight}
    <button class="button primary" type="button" onclick={() => onnext(answer)}>
      {t(ui.continue)}
    </button>
    {#if card.win}<WinBreakdown result={card.win} />{/if}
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

  h2 {
    margin: 0;
    font-size: 1.25rem;
    text-align: center;
  }

  .button {
    min-width: 12rem;
  }

  section :global(.breakdown) {
    width: 100%;
  }
</style>
