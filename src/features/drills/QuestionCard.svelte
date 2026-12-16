<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { randomSeed } from '../../app/seed';
  import { createRng, shuffle } from '../../engine/rng';
  import Question from '../../ui/Question.svelte';
  import TileRows from '../../ui/TileRows.svelte';
  import type { QuestionCard } from './card';
  import WinSituation from './WinSituation.svelte';

  let { card, onanswer }: { card: QuestionCard; onanswer: (isRight: boolean) => void } = $props();

  const order = shuffle(createRng(randomSeed()), [0, 1, 2]);
  const options = $derived(order.map((index) => card.options[index]!));
</script>

<h2>{t(card.question)}</h2>
{#if card.win}<WinSituation input={card.win.input} />{/if}
{#if card.tiles}<TileRows rows={card.tiles} marks={card.marks} />{/if}
<Question {options} correct={order.indexOf(0)} why={card.why} marks={card.marks} {onanswer} />

<style>
  h2 {
    margin: 0;
    font-size: 1.25rem;
    text-align: center;
  }
</style>
