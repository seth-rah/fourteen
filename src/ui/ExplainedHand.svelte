<script lang="ts">
  import { t } from '../app/language.svelte';
  import { shortTermName, terms } from '../content/terms';
  import { ui } from '../content/ui';
  import type { WinInput } from '../engine/score';
  import type { Explanation } from '../explain/explainWin';
  import type { WinStep } from '../explain/yakuSteps';
  import Tile, { type TileState } from './Tile.svelte';

  interface Props {
    explanation: Explanation;
    input: WinInput;
    /** Points out the tiles that earned this; all look the same without it. */
    step?: WinStep;
    /** Writes the fu on the blocks that earned them. */
    showsFu?: boolean;
  }

  let { explanation, input, step, showsFu = false }: Props = $props();

  const isHighlighted = (block: number, index: number) =>
    step?.highlight.some((ref) => ref.block === block && ref.index === index) ?? false;

  function stateOf(block: number, index: number): TileState {
    if (!step) return 'normal';
    return isHighlighted(block, index) ? 'highlight' : 'dim';
  }

  const reasonFor = (block: number, index: number) =>
    step && isHighlighted(block, index) ? shortTermName(terms[step.term]) : undefined;

  const isWinningTile = (block: number, index: number) =>
    explanation.winning.block === block && explanation.winning.index === index;

  const chipsOn = (block: number) => explanation.fuChips.filter((chip) => chip.block === block);
</script>

<div class="hand" role="group" aria-label={t(ui.winningHand)}>
  {#each explanation.blocks as block, blockIndex (blockIndex)}
    <div class="block" class:called={block.meld}>
      <span class="tiles">
        {#each block.tiles as tile, index (index)}
          <span
            class="tile"
            class:pop={isHighlighted(blockIndex, index)}
            style:--order={index}
            title={reasonFor(blockIndex, index)}
          >
            <Tile
              {tile}
              state={stateOf(blockIndex, index)}
              sideways={block.meld?.calledIndex === index}
            />
            {#if isWinningTile(blockIndex, index)}
              <span class="win-mark" title={t(ui.winningTile)}>
                {input.by === 'ron' ? 'Ron' : 'Tsumo'}
              </span>
            {/if}
          </span>
        {/each}
      </span>
      {#if showsFu}
        {#each chipsOn(blockIndex) as chip (chip.label.en)}
          <span class="fu-chip">+{chip.fu} {t(chip.label)}</span>
        {/each}
      {/if}
    </div>
  {/each}
  {#if input.kita}
    <div class="block called">
      <span class="tiles">
        {#each { length: input.kita } as _, index (index)}
          <Tile tile="4z" state={step && step.term !== 'kita' ? 'dim' : 'normal'} />
        {/each}
      </span>
    </div>
  {/if}
</div>

<style>
  .hand {
    display: flex;
    flex-wrap: wrap;
    gap: 1.4rem 0.8rem;
    align-items: flex-end;
    justify-content: center;
    padding-block: 0.4rem 1.1rem;
  }

  .block {
    display: grid;
    gap: 1.2rem;
    justify-items: center;
    align-content: start;
  }

  .called {
    --tile-scale: 0.8;
  }

  .tiles {
    display: inline-flex;
    gap: 2px;
    align-items: flex-end;
  }

  .tile {
    position: relative;
    display: flex;
  }

  .pop {
    animation: pop 380ms ease-out backwards;
    animation-delay: calc(var(--order) * 60ms);
  }

  @keyframes pop {
    from {
      transform: scale(0.82);
    }

    60% {
      transform: scale(1.12);
    }
  }

  .win-mark {
    position: absolute;
    top: 100%;
    left: 50%;
    translate: -50% 4px;
    color: var(--link);
    font-size: 0.7rem;
    font-weight: 800;
    line-height: 1;
  }

  .fu-chip {
    padding: 0.15rem 0.55rem;
    border-radius: 999px;
    background: var(--background);
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
  }
</style>
