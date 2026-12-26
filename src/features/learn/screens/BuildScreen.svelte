<script lang="ts">
  import { t } from '../../../app/language.svelte';
  import { ui } from '../../../content/ui';
  import { blockShape, type BlockShape } from '../../../engine/shape';
  import { parseTiles, suitOf, typeOf } from '../../../engine/tiles';
  import type { BuildScreen } from '../../../tracks/types';
  import Hand from '../../../ui/Hand.svelte';

  let { screen, onsolved }: { screen: BuildScreen; onsolved: () => void } = $props();

  const tiles = $derived(parseTiles(screen.tiles));
  const needed = $derived(screen.goal === 'pair' ? 2 : 3);
  let picked = $state<number[]>([]);
  let outcome = $state<'right' | 'wrong' | null>(null);

  function pick(index: number) {
    if (outcome === 'right') return;
    if (outcome === 'wrong') picked = [];
    outcome = null;
    picked = picked.includes(index)
      ? picked.filter((other) => other !== index)
      : [...picked, index];
    if (picked.length < needed) return;
    const isGoal = blockShape(picked.map((position) => tiles[position]!)) === screen.goal;
    outcome = isGoal ? 'right' : 'wrong';
    if (isGoal) onsolved();
  }

  const MISTAKES = {
    sequence: ui.notInARow,
    triplet: ui.notTheSame,
    pair: ui.notTheSame,
  } satisfies Record<BlockShape, unknown>;

  const mistake = $derived.by(() => {
    const suits = new Set(picked.map((index) => suitOf(typeOf(tiles[index]!))));
    return suits.size > 1 ? ui.mixedSuits : MISTAKES[screen.goal];
  });

  const stateOf = (index: number) => {
    if (!picked.includes(index)) return outcome === 'right' ? 'dim' : 'normal';
    return outcome === 'right' ? 'highlight' : outcome === 'wrong' ? 'crossed' : 'selected';
  };
</script>

<Hand {tiles} label={t(ui.yourTiles)} {stateOf} onpick={pick} />
<p role="status">
  {#if outcome === 'right'}
    <strong>{t(ui.right)}</strong>
  {:else if outcome === 'wrong'}
    <strong>{t(ui.tryAgain)}</strong> {t(mistake)}
  {/if}
</p>

<style>
  p {
    min-height: 1.5rem;
    max-width: 38rem;
    margin: 0;
    text-align: center;
    text-wrap: balance;
  }
</style>
