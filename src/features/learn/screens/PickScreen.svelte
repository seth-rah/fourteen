<script lang="ts">
  import { createRng, shuffle } from '../../../engine/rng';
  import type { PickScreen } from '../../../tracks/types';
  import Question from '../../../ui/Question.svelte';
  import TileRows from '../../../ui/TileRows.svelte';
  import { randomSeed } from '../../../app/seed';

  let { screen, onsolved }: { screen: PickScreen; onsolved: () => void } = $props();

  const order = shuffle(createRng(randomSeed()), [0, 1, 2]);
  const options = $derived(order.map((index) => screen.options[index]!));
</script>

{#if screen.tiles}<TileRows rows={screen.tiles} marks={screen.marks} />{/if}
<Question
  {options}
  correct={order.indexOf(0)}
  why={screen.why}
  marks={screen.marks}
  onanswer={onsolved}
/>
