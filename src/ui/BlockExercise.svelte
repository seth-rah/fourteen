<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../app/language.svelte';
  import { fill } from '../content/fill';
  import type { Text } from '../content/types';
  import { blockOutlooks, kindNames, ui, type BlockOutlook } from '../content/ui';
  import {
    arrangementOf,
    availableTypes,
    bestArrangement,
    copiesOutside,
    finishingTypes,
    isFinishable,
    shapeKind,
    unfinishedBlocks,
    winningSplits,
  } from '../engine/arrangement';
  import { isWaitingForATile } from '../engine/shape';
  import {
    compareCodes,
    formatTiles,
    suitOf,
    TILE_TYPES,
    typeOf,
    type TileCode,
    type TileType,
  } from '../engine/tiles';
  import BlockRow from './BlockRow.svelte';
  import Hand from './Hand.svelte';
  import RichText from './RichText.svelte';
  import Tile from './Tile.svelte';
  import { useTileSkin } from './tileSkin';

  interface Props {
    /** A hand whose best split has exactly one pair and may lack a few tiles. */
    tiles: TileCode[];
    /** Called once every block is finished; right means without a wrong tile and without help. */
    onsolved: (isRight: boolean) => void;
  }

  let { tiles, onsolved }: Props = $props();

  interface Verdict {
    praise: Text;
    /** How it compares with other splits. */
    comparison: Text | null;
    /** What is special about the blocks this split leaves unfinished. */
    own: Text[];
    /** The same for a stronger split, if there is one. */
    stronger: Text[];
    /** The hand wins with more tiles than this split shows. */
    showsAllWins?: boolean;
  }

  const LARGEST_BLOCK = 3;
  const PLAYERS = 4;

  const themed = useTileSkin();

  let phase = $state<'sort' | 'finish' | 'done'>('sort');
  let blocks = $state.raw<TileCode[][]>([]);
  let loose = $state.raw<TileCode[]>(untrack(() => inOrder(tiles)));
  let picked = $state<number[]>([]);
  let feedback = $state.raw<Text[]>([]);
  /** The position of the block that should be taken apart again. */
  let blockInTheWay = $state<number | null>(null);
  let isRight = $state(true);
  /** What this split is worth. The details would give the missing tile away, so they come last. */
  let verdict = $state.raw<Verdict | null>(null);
  /** The tiles that finished a block, by the position of that block. */
  let added = $state.raw<Record<number, TileCode>>({});
  let chosenTarget = $state<number | null>(null);

  const best = $derived(bestArrangement(tiles));
  const pickedCodes = $derived(picked.map((index) => loose[index]!));
  const open = $derived(unfinishedBlocks(blocks));
  const blocksToMake = $derived(Math.ceil(tiles.length / LARGEST_BLOCK));
  const target = $derived(
    chosenTarget !== null && open.includes(blocks[chosenTarget]!)
      ? chosenTarget
      : blocks.findIndex((block) => open.includes(block)),
  );
  const wins = $derived(winningSplits(tiles, PLAYERS));
  /** The hand can win with tiles that finish none of the blocks the player left unfinished. */
  const hasHiddenWaits = $derived(
    wins.some(({ tile }) => !open.some((block) => availableTypes(block, tiles).includes(tile))),
  );
  const task = $derived(hasHiddenWaits ? fill(ui.finishHand, { n: wins.length }) : ui.finishBlocks);
  const choices = $derived.by(() => {
    const block = blocks[target];
    if (!block) return [];
    const suits = [typeOf(block[0]!), ...wins.map(({ tile }) => tile)].map(suitOf);
    return TILE_TYPES.filter((type) => suits.includes(suitOf(type)));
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

  const alternatives = (types: TileCode[]): string =>
    types.map((type) => marker([type])).join(' / ');

  /** The tiles of an unfinished block and the places where one is missing, in order. */
  const placesOf = (block: TileCode[]) =>
    [
      ...block.map((tile) => ({ tile, isMissing: false })),
      ...availableTypes(block, tiles).map((tile) => ({ tile, isMissing: true })),
    ].sort((a, b) => compareCodes(a.tile, b.tile));

  function outlookKind(block: TileCode[]): BlockOutlook {
    const isOneSided = availableTypes(block, tiles).length === 1;
    const kind = shapeKind(block) as BlockOutlook;
    return kind === 'two-sided' && isOneSided ? 'one-side-left' : kind;
  }

  /** What can finish these blocks. They are alternatives when they are pairs. */
  function outlookOf(group: TileCode[][]): Text {
    const types = group.flatMap((block) => availableTypes(block, tiles));
    return fill(blockOutlooks[outlookKind(group[0]!)], {
      block: group.map(marker).join(' '),
      tiles: alternatives(types),
      n: types.reduce((sum, type) => sum + copiesOutside(type, tiles), 0),
    });
  }

  /** One line for each unfinished block, and one for all pairs, as only one of them has to grow. */
  function outlooksOf(unfinished: TileCode[][]): Text[] {
    const isPair = (block: TileCode[]) => shapeKind(block) === 'pair';
    const pairs = unfinished.filter(isPair);
    const others = unfinished.filter((block) => !isPair(block)).map((block) => [block]);
    return [...others, ...(pairs.length > 0 ? [pairs] : [])].map(outlookOf);
  }

  function verdictOn(chances: number): Verdict {
    if (hasHiddenWaits) {
      return { praise: ui.goodSplit, comparison: null, own: [], stronger: [], showsAllWins: true };
    }
    const own = unfinishedBlocks(blocks);
    if (chances < best.chances) {
      const better = unfinishedBlocks(best.blocks);
      return {
        praise: ui.goodSplit,
        comparison: ui.hasBetterSplit,
        own: outlooksOf(differing(own, better)),
        stronger: outlooksOf(differing(better, own)),
      };
    }
    const narrow = outlooksOf(own.filter((block) => outlookKind(block) !== 'two-sided'));
    return {
      praise: ui.bestSplit,
      comparison: narrow.length > 0 ? ui.noBetterSplit : null,
      own: narrow,
      stronger: [],
    };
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
      return fill(ui.usedUp, {
        block: marker(usedUp),
        tiles: alternatives(finishingTypes(usedUp)),
      });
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
    verdict = verdictOn(chosen.chances);
    feedback = [];
    phase = 'finish';
  }

  function showBest() {
    ({ blocks, loose } = best);
    picked = [];
    blockInTheWay = null;
    isRight = false;
    settle();
  }

  function tryToFinish(choice: number) {
    const tile = choices[choice]!;
    const hand = blocks.flat();
    const fits = (index: number) =>
      open.includes(blocks[index]!) && availableTypes(blocks[index]!, hand).includes(tile);
    const finished = [target, ...blocks.keys()].find(fits);
    if (finished !== undefined) addTo(finished, tile);
    else if (!regroupWith(tile)) refuse(tile);
  }

  function addTo(index: number, tile: TileType) {
    const block = blocks[index]!;
    const takes = fill(ui.takes, {
      block: marker(block),
      tiles: alternatives(availableTypes(block, [...blocks.flat(), ...loose])),
    });
    added = { ...added, [index]: tile };
    blocks = blocks.with(index, inOrder([...block, tile]));
    proceed(takes);
  }

  /** Splits the hand anew if that is what makes this tile useful. */
  function regroupWith(tile: TileType): boolean {
    const held = [...blocks.flat(), ...loose];
    const hand = isWaitingForATile(held) ? held : blocks.flat();
    const next = bestArrangement([...hand, tile]);
    if (next.missing >= bestArrangement(hand).missing || !isFinishable(next)) return false;
    ({ blocks, loose } = next);
    added = { [blocks.findIndex((block) => block.includes(tile))]: tile };
    proceed(fill(ui.regrouped, { tile: marker([tile]) }));
    return true;
  }

  function refuse(tile: TileType) {
    isRight = false;
    feedback = [
      fill(hasHiddenWaits ? ui.doesNotFinishHand : ui.doesNotFit, {
        tile: marker([tile]),
        block: marker(blocks[target]!),
      }),
    ];
  }

  function proceed(remark: Text) {
    chosenTarget = null;
    if (unfinishedBlocks(blocks).length > 0) feedback = [remark];
    else finish(verdict?.showsAllWins ? everyWin() : [remark]);
  }

  /** Each winning tile with the blocks that only it leads to. */
  function everyWin(): Text[] {
    const isShared = (block: TileCode[]) =>
      wins.every((win) => win.blocks.some((other) => marker(other) === marker(block)));
    const lines = wins.map(({ tile, blocks: split }) =>
      fill(ui.winningSplit, {
        tile: marker([tile]),
        blocks: split
          .filter((block) => !isShared(block))
          .map(marker)
          .join(' '),
      }),
    );
    return [ui.everyWin, ...lines];
  }

  function finish(remarks: Text[]) {
    phase = 'done';
    const goodbye = loose.length > 0 ? [fill(ui.looseGoes, { tiles: marker(loose) })] : [];
    feedback = [...remarks, ...goodbye, ui.blocksDone];
    onsolved(isRight);
  }

  function press(index: number) {
    if (phase === 'sort') release(index);
    else if (open.includes(blocks[index]!)) chosenTarget = index;
  }

  /** With two pairs only one has to grow, so just the one in question is called unfinished. */
  const isLabelled = (index: number): boolean =>
    index === target || shapeKind(blocks[index]!) !== 'pair';

  function nameOf(block: TileCode[], isUnfinished: boolean): string {
    const kind = t(kindNames[shapeKind(block)!]);
    if (!isUnfinished) return kind;
    return hasHiddenWaits ? t(ui.unfinished) : `${kind}, ${t(ui.unfinished)}`;
  }

  const stateOf = (block: number) => (tile: number) =>
    added[block] !== undefined && blocks[block]!.indexOf(added[block]) === tile
      ? 'highlight'
      : 'normal';
</script>

{#snippet lines(texts: Text[])}
  {#each texts as text, index (index)}<p><RichText {text} /></p>{/each}
{/snippet}

{#snippet outlooks(title: Text, texts: Text[])}
  {#if texts.length > 0}
    <div class="outlooks">
      <p class="title">{t(title)}</p>
      {@render lines(texts)}
    </div>
  {/if}
{/snippet}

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
          {#if isOpen && !hasHiddenWaits}
            {#each placesOf(block) as { tile, isMissing }, position (position)}
              {#if isMissing}
                <span class="place" role="img" aria-label={t(ui.missingTile)}></span>
              {:else}
                <Tile {tile} />
              {/if}
            {/each}
          {:else}
            <Hand tiles={block} stateOf={stateOf(index)} />
          {/if}
        </span>
        {#if !themed.skin}
          <span class="kind">
            {nameOf(block, isOpen && isLabelled(index))}
          </span>
        {/if}
      </button>
    {/each}
    {#if phase === 'sort'}
      {#each { length: Math.max(0, blocksToMake - blocks.length) }, index (index)}
        <span class="slot" aria-hidden="true">{blocks.length + index + 1}</span>
      {/each}
    {/if}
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
    {#if phase !== 'sort' && verdict}{@render lines([verdict.praise])}{/if}
    {@render lines(feedback)}
    {#if phase === 'done' && verdict?.comparison}
      {@render lines([verdict.comparison])}
      {@render outlooks(ui.leftUnfinished, verdict.own)}
      {@render outlooks(ui.strongerUnfinished, verdict.stronger)}
      {#if verdict.stronger.length > 0}
        <BlockRow
          label={t(ui.strongerSplit)}
          blocks={best.blocks}
          loose={best.loose}
          unfinished={unfinishedBlocks(best.blocks)}
        />
      {/if}
    {/if}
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
    <p class="task">{t(task)}</p>
    <Hand tiles={choices} label={t(task)} onpick={tryToFinish} />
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

  .slot {
    display: grid;
    place-items: center;
    width: calc(var(--hand-tile) * 2);
    min-height: calc(var(--hand-tile) * 1.36 + 2.4rem);
    border: 1px dashed var(--muted);
    border-radius: 0.5rem;
    color: var(--muted);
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
    text-wrap: balance;
  }

  .feedback {
    --tile-scale: 0.8;
    display: grid;
    gap: 0.4rem;
    justify-items: center;
    max-width: 44rem;
    min-height: 1.5rem;
    font-weight: 600;
    text-align: center;
  }

  .feedback :global(ul) {
    justify-content: center;
  }

  .outlooks {
    display: grid;
    gap: 0.2rem;
  }

  .title {
    color: var(--muted);
    font-weight: 400;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    justify-content: center;
  }

  .task {
    font-weight: 700;
    text-align: center;
  }
</style>
