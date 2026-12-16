<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../app/language.svelte';
  import { fill } from '../content/fill';
  import type { Text } from '../content/types';
  import { kindNames, ui } from '../content/ui';
  import {
    arrangementOf,
    availableTypes,
    bestArrangement,
    finishingTypes,
    isFinishable,
    shapeKind,
    unfinishedBlocks,
  } from '../engine/arrangement';
  import {
    compareCodes,
    formatTiles,
    suitOf,
    TILE_TYPES,
    typeOf,
    type TileCode,
  } from '../engine/tiles';
  import Hand from './Hand.svelte';
  import RichText from './RichText.svelte';
  import { useTileSkin } from './tileSkin';

  interface Props {
    /** A hand whose best split has exactly one pair and may lack a few tiles. */
    tiles: TileCode[];
    /** Called once every block is finished, with whether the solution was shown. */
    onsolved: (wasShown: boolean) => void;
  }

  let { tiles, onsolved }: Props = $props();

  const LARGEST_BLOCK = 3;

  const themed = useTileSkin();

  let phase = $state<'sort' | 'finish' | 'done'>('sort');
  let blocks = $state.raw<TileCode[][]>([]);
  let loose = $state.raw<TileCode[]>(untrack(() => inOrder(tiles)));
  let picked = $state<number[]>([]);
  let feedback = $state.raw<Text[]>([]);
  /** The position of the block that should be taken apart again. */
  let blockInTheWay = $state<number | null>(null);
  let wasShown = $state(false);
  /** The tiles that finished a block, by the position of that block. */
  let added = $state.raw<Record<number, TileCode>>({});
  let chosenTarget = $state<number | null>(null);

  const best = $derived(bestArrangement(tiles));
  const pickedCodes = $derived(picked.map((index) => loose[index]!));
  const open = $derived(unfinishedBlocks(blocks));
  const target = $derived(
    chosenTarget !== null && open.includes(blocks[chosenTarget]!)
      ? chosenTarget
      : blocks.findIndex((block) => open.includes(block)),
  );
  const choices = $derived.by(() => {
    const block = blocks[target];
    return block ? TILE_TYPES.filter((type) => suitOf(type) === suitOf(typeOf(block[0]!))) : [];
  });

  function inOrder(codes: TileCode[]): TileCode[] {
    return [...codes].sort(compareCodes);
  }

  const marker = (codes: TileCode[]): string => `{${formatTiles(inOrder(codes))}}`;

  /** What is left of some tiles once others are taken away, copy by copy. */
  function minus(codes: TileCode[], others: TileCode[]): TileCode[] {
    const rest = [...codes];
    for (const other of others) {
      const index = rest.indexOf(other);
      if (index >= 0) rest.splice(index, 1);
    }
    return rest;
  }

  const differing = (from: TileCode[][], others: TileCode[][]): TileCode[][] => {
    const known = others.map(marker);
    return from.filter((block) => {
      const index = known.indexOf(marker(block));
      if (index >= 0) known.splice(index, 1);
      return index < 0;
    });
  };

  function pick(index: number) {
    picked = picked.includes(index)
      ? picked.filter((other) => other !== index)
      : [...picked, index].slice(-LARGEST_BLOCK);
  }

  function makeBlock() {
    const block = inOrder(pickedCodes);
    blocks = [...blocks, block];
    loose = minus(loose, block);
    picked = [];
    judge();
    if (blockInTheWay === null && loose.length === 0) settle();
  }

  function release(index: number) {
    loose = inOrder([...loose, ...blocks[index]!]);
    blocks = blocks.toSpliced(index, 1);
    picked = [];
    judge();
  }

  /** Speaks up as soon as the blocks made so far lead further away from a full hand. */
  function judge() {
    const reachable = bestArrangement(tiles, blocks);
    if (reachable.missing === best.missing) {
      blockInTheWay = null;
      feedback = [];
      return;
    }
    const culprit = blocks.findLastIndex(
      (_, index) => bestArrangement(tiles, blocks.toSpliced(index, 1)).missing === best.missing,
    );
    blockInTheWay = culprit < 0 ? blocks.length - 1 : culprit;
    feedback = [nudgeAbout(blocks[blockInTheWay]!, minus(reachable.loose, best.loose))];
  }

  function nudgeAbout(block: TileCode[], alone: TileCode[]): Text {
    const isRunCut = alone.some((code) => !block.includes(code));
    return isRunCut
      ? fill(ui.nudgeEdge, { block: marker(block), alone: marker(alone) })
      : fill(ui.nudgeOther, { block: marker(block) });
  }

  /** Says what keeps these blocks from becoming a full hand with one tile each. */
  function obstacle(): Text {
    const usedUp = unfinishedBlocks(blocks).find(
      (block) => availableTypes(block, tiles).length === 0,
    );
    if (usedUp) {
      const needed = finishingTypes(usedUp).map((type) => marker([type]));
      return fill(ui.usedUp, { block: marker(usedUp), tiles: needed.join(' / ') });
    }
    if (!blocks.some((block) => shapeKind(block) === 'pair')) return ui.needsPair;
    if (loose.length > 1) return fill(ui.needsBlock, { alone: marker(loose) });
    return fill(ui.nudgeOther, { block: marker(unfinishedBlocks(blocks)[0] ?? blocks.at(-1)!) });
  }

  /** Accepts the split, unless tiles that were left over would still form a block. */
  function settle() {
    const chosen = arrangementOf(blocks, loose);
    const reachable = bestArrangement(tiles, blocks);
    if (chosen.missing > reachable.missing) {
      const [overlooked] = differing(reachable.blocks, blocks);
      feedback = [fill(ui.looseFit, { tiles: marker(overlooked!) })];
      return;
    }
    if (chosen.missing === 0) {
      finish([]);
      return;
    }
    if (!isFinishable(chosen)) {
      blockInTheWay = blocks.length - 1;
      feedback = [obstacle()];
      return;
    }
    const better = differing(unfinishedBlocks(best.blocks), blocks);
    feedback = [
      chosen.chances < best.chances
        ? fill(ui.goodSplit, {
            best: better.map(marker).join(' '),
            n: best.chances,
            m: chosen.chances,
          })
        : ui.bestSplit,
    ];
    phase = 'finish';
  }

  function showBest() {
    ({ blocks, loose } = best);
    picked = [];
    blockInTheWay = null;
    wasShown = true;
    settle();
  }

  function tryToFinish(choice: number) {
    const block = blocks[target]!;
    const tile = choices[choice]!;
    const fitting = availableTypes(block, [...blocks.flat(), ...loose]);
    if (!fitting.some((type) => type === tile)) {
      feedback = [fill(ui.doesNotFit, { tile: marker([tile]), block: marker(block) })];
      return;
    }
    added = { ...added, [target]: tile };
    blocks = blocks.with(target, inOrder([...block, tile]));
    chosenTarget = null;
    const takes = fill(ui.takes, {
      block: marker(block),
      tiles: fitting.map((type) => marker([type])).join(' / '),
    });
    if (unfinishedBlocks(blocks).length > 0) feedback = [takes];
    else finish([takes]);
  }

  function finish(remarks: Text[]) {
    phase = 'done';
    const goodbye = loose.length > 0 ? [fill(ui.looseGoes, { tiles: marker(loose) })] : [];
    feedback = [...remarks, ...goodbye, ui.blocksDone];
    onsolved(wasShown);
  }

  function press(index: number) {
    if (phase === 'sort') release(index);
    else if (open.includes(blocks[index]!)) chosenTarget = index;
  }

  const stateOf = (block: number) => (tile: number) =>
    added[block] !== undefined && blocks[block]!.indexOf(added[block]) === tile
      ? 'highlight'
      : 'normal';
</script>

<div class="exercise">
  <div class="blocks" role="group" aria-label={t(ui.blocks)}>
    {#each blocks as block, index (index)}
      {@const isOpen = phase === 'finish' && open.includes(block)}
      <button
        type="button"
        class:target={isOpen && index === target}
        disabled={phase !== 'sort' && !isOpen}
        title={phase === 'sort' ? t(ui.takeApart) : undefined}
        onclick={() => press(index)}
      >
        <span class="tiles">
          <Hand tiles={block} stateOf={stateOf(index)} />
          {#if isOpen}<span class="place"></span>{/if}
        </span>
        {#if !themed.skin}<span class="kind">{t(kindNames[shapeKind(block)!])}</span>{/if}
      </button>
    {/each}
  </div>

  {#if phase === 'sort'}
    <Hand
      tiles={loose}
      label={t(ui.yourTiles)}
      stateOf={(index) => (picked.includes(index) ? 'selected' : 'normal')}
      onpick={pick}
    />
  {:else if loose.length > 0}
    <div class="leftover" class:gone={phase === 'done'}><Hand tiles={loose} /></div>
  {/if}

  <div class="feedback" role="status">
    {#each feedback as text (text.en)}<p><RichText {text} /></p>{/each}
  </div>

  {#if phase === 'sort'}
    <div class="actions">
      {#if blockInTheWay !== null}
        {@const index = blockInTheWay}
        <button class="button primary" type="button" onclick={() => release(index)}>
          {t(ui.lookAgain)}
        </button>
        <button class="button" type="button" onclick={showBest}>{t(ui.showMe)}</button>
      {:else}
        <button
          class="button primary"
          type="button"
          disabled={shapeKind(pickedCodes) === null}
          onclick={makeBlock}
        >
          {t(ui.makeBlock)}
        </button>
        <button class="button" type="button" disabled={blocks.length === 0} onclick={settle}>
          {t(ui.allBlocks)}
        </button>
      {/if}
    </div>
  {:else if phase === 'finish'}
    <p class="task">{t(ui.finishBlocks)}</p>
    <Hand tiles={choices} label={t(ui.finishBlocks)} onpick={tryToFinish} />
  {/if}
</div>

<style>
  .exercise {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
    justify-items: center;
    width: 100%;
  }

  .blocks {
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
    justify-content: center;
    min-height: calc(var(--hand-tile) * 1.36 + 2.4rem);
  }

  .blocks button {
    display: grid;
    gap: 0.2rem;
    justify-items: center;
    padding: 0.35rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    background: none;
    color: var(--muted);
    font: inherit;
    font-size: 0.85rem;
    cursor: pointer;
    animation: gather 250ms ease-out;
  }

  .blocks button:disabled {
    cursor: default;
  }

  .blocks .target {
    border: 2px solid var(--accent);
    color: var(--text);
  }

  @keyframes gather {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
  }

  .tiles {
    display: flex;
    gap: 2px;
  }

  .place {
    width: var(--hand-tile);
    height: calc(var(--hand-tile) * 1.36);
    border: 2px dashed var(--accent);
    border-radius: 0.3rem;
  }

  .leftover {
    transition: opacity 800ms;
  }

  .gone {
    opacity: 0.25;
  }

  p {
    margin: 0;
  }

  .feedback {
    display: grid;
    gap: 0.4rem;
    max-width: 38rem;
    min-height: 1.5rem;
    font-weight: 600;
    text-align: center;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    justify-content: center;
  }

  .task {
    font-weight: 700;
  }
</style>
