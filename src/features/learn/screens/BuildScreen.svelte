<script lang="ts">
  import { t } from '../../../app/language.svelte';
  import { ui } from '../../../content/ui';
  import { blockShape } from '../../../engine/shape';
  import { parseTiles } from '../../../engine/tiles';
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

  const stateOf = (index: number) => {
    if (!picked.includes(index)) return outcome === 'right' ? 'dim' : 'normal';
    return outcome === 'right' ? 'highlight' : outcome === 'wrong' ? 'crossed' : 'selected';
  };
</script>

<Hand {tiles} label={t(ui.yourTiles)} {stateOf} onpick={pick} />
<p role="status">
  {#if outcome}{t(outcome === 'right' ? ui.right : ui.tryAgain)}{/if}
</p>

<style>
  p {
    min-height: 1.5rem;
    margin: 0;
    font-weight: 700;
  }
</style>
