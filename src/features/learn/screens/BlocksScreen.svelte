<script lang="ts">
  import { t } from '../../../app/language.svelte';
  import { ui } from '../../../content/ui';
  import { blockShape, splitIntoBlocks } from '../../../engine/shape';
  import { parseTiles } from '../../../engine/tiles';
  import type { BlocksScreen } from '../../../tracks/types';
  import Hand from '../../../ui/Hand.svelte';

  let { screen, onsolved }: { screen: BlocksScreen; onsolved: () => void } = $props();

  const tiles = $derived(parseTiles(screen.tiles));
  let blocks = $state<number[][]>([]);
  let picked = $state<number[]>([]);
  let message = $state<'blocked' | null>(null);

  const free = $derived(tiles.map((_, index) => index).filter((i) => !blocks.flat().includes(i)));
  const codesOf = (positions: number[]) => positions.map((position) => tiles[position]!);
  const pickedShape = $derived(blockShape(codesOf(picked)));
  const hasPair = $derived(blocks.some((block) => block.length === 2));
  const canGroup = $derived(pickedShape !== null && !(pickedShape === 'pair' && hasPair));
  const isDone = $derived(free.length === 0);

  /** Whether the tiles still loose can be split completely. */
  const canFinish = (rest: number[]) =>
    rest.length === 0 ||
    (hasPair ? splitIntoBlocks([...codesOf(rest), '7z', '7z']) : splitIntoBlocks(codesOf(rest)));

  function pick(freeIndex: number) {
    const index = free[freeIndex]!;
    message = null;
    picked = picked.includes(index)
      ? picked.filter((other) => other !== index)
      : [...picked, index].slice(-3);
  }

  function group() {
    blocks = [...blocks, picked];
    picked = [];
    if (!canFinish(free)) message = 'blocked';
    if (isDone) onsolved();
  }

  function release(block: number) {
    if (isDone) return;
    blocks = blocks.filter((_, index) => index !== block);
    message = null;
  }
</script>

<div class="blocks" role="group" aria-label={t(ui.blocks)}>
  {#each blocks as block, index (block.join())}
    <button type="button" onclick={() => release(index)} title={t(ui.takeApart)}>
      <Hand tiles={codesOf(block)} stateOf={() => (isDone ? 'highlight' : 'normal')} />
    </button>
  {/each}
</div>

{#if !isDone}
  <Hand
    tiles={codesOf(free)}
    label={t(ui.yourTiles)}
    stateOf={(index) => (picked.includes(free[index]!) ? 'selected' : 'normal')}
    onpick={pick}
  />
  <button class="button" type="button" disabled={!canGroup} onclick={group}>
    {t(ui.makeBlock)}
  </button>
{/if}
<p role="status">
  {#if isDone}{t(ui.blocksDone)}{:else if message}{t(ui.blocksBlocked)}{/if}
</p>

<style>
  .blocks {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    justify-content: center;
    min-height: 3.5rem;
  }

  .blocks button {
    padding: 0.35rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    background: none;
    cursor: pointer;
  }

  p {
    min-height: 1.5rem;
    margin: 0;
    font-weight: 700;
    text-align: center;
  }
</style>
