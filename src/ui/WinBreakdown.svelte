<script lang="ts">
  import { formatNumber, t } from '../app/language.svelte';
  import { terms } from '../content/terms';
  import { ui } from '../content/ui';
  import { badgeLabels } from '../content/winCaptions';
  import type { WinResult } from '../engine/score';
  import { doraFor, type TileCode } from '../engine/tiles';
  import { explainWin } from '../explain/explainWin';
  import ScoreTable from './ScoreTable.svelte';
  import TermName from './TermName.svelte';
  import Tile, { type TileState } from './Tile.svelte';
  import { handValue, stepValue } from './winStepLabels';

  interface Props {
    result: WinResult;
    /** Leaves out Chi and Pon for learners who have not met them yet. */
    beforeCalls?: boolean;
  }

  let { result, beforeCalls = false }: Props = $props();

  const explanation = $derived(explainWin(result));
  const input = $derived(result.input);
  const hasFuStep = $derived(explanation.fuChips.length > 0);
  const totalAt = $derived(explanation.steps.length + (hasFuStep ? 1 : 0));

  let position = $state(0);
  let run = $state(0);

  const step = $derived(explanation.steps[position]);
  const crossedOut = $derived(
    (step?.crossed ?? []).filter(
      (crossed) => !beforeCalls || crossed.kind === 'tiles' || crossed.action === 'Ron',
    ),
  );
  const showsFu = $derived(hasFuStep && position === explanation.steps.length);
  const showsTotal = $derived(position === totalAt);

  $effect(() => {
    void result;
    position = 0;
  });

  function replay() {
    position = 0;
    run++;
  }

  const isHighlighted = (block: number, index: number) =>
    step?.highlight.some((ref) => ref.block === block && ref.index === index) ?? false;

  function stateOf(block: number, index: number): TileState {
    if (!step) return 'normal';
    return isHighlighted(block, index) ? 'highlight' : 'dim';
  }

  const isWinningTile = (block: number, index: number) =>
    explanation.winning.block === block && explanation.winning.index === index;

  const chipsOn = (block: number) => explanation.fuChips.filter((chip) => chip.block === block);
  const generalChips = $derived(explanation.fuChips.filter(({ block }) => block === undefined));
  const fuTexts = { exact: ui.fuExact, up: ui.fuRounded, 'open-minimum': ui.fuOpenMinimum };

  const paymentText = $derived.by(() => {
    const { payment } = result;
    if (payment.by === 'ron') return t(ui.paysRon);
    const other = formatNumber(payment.fromOther);
    if (payment.fromDealer === 0) return t(ui.paysTsumoDealer, { other });
    return t(ui.paysTsumo, { dealer: formatNumber(payment.fromDealer), other });
  });
</script>

{#snippet pointsAt(indicator: TileCode, isCounted = false)}
  <Tile tile={indicator} />
  <span aria-hidden="true">→</span>
  <span class="visually-hidden">{t(ui.pointsAt)}</span>
  <Tile tile={doraFor(indicator, input.players)} state={isCounted ? 'highlight' : 'normal'} />
{/snippet}

{#snippet indicatorRow(name: string, indicators: TileCode[])}
  {#if indicators.length > 0}
    <div class="indicators" role="group" aria-label={name}>
      <span>{name}</span>
      {#each indicators as indicator, index (index)}
        <span class="pair">{@render pointsAt(indicator)}</span>
      {/each}
    </div>
  {/if}
{/snippet}

<section class="breakdown" aria-label={t(ui.winBreakdown)}>
  {#key `${position}-${run}`}
    <div class="hand" role="group" aria-label={t(ui.winningHand)}>
      {#each explanation.blocks as block, blockIndex (blockIndex)}
        <div class="block">
          <span class="tiles">
            {#each block.tiles as tile, index (index)}
              <span class="tile" class:pop={isHighlighted(blockIndex, index)} style:--order={index}>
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
        <div class="block" class:kita={step?.term === 'kita'}>
          <span class="tiles">
            {#each { length: input.kita } as _, index (index)}
              <Tile tile="4z" state={step && step.term !== 'kita' ? 'dim' : 'normal'} />
            {/each}
          </span>
        </div>
      {/if}
    </div>
  {/key}

  <div class="dora">
    {@render indicatorRow('Dora', input.doraIndicators)}
    {@render indicatorRow(t(ui.uraDora), input.riichi ? (input.uraIndicators ?? []) : [])}
  </div>

  <div class="columns">
    {#key `${position}-${run}`}
      <div class="stage" aria-live="polite">
        {#if step}
          <h3>
            <span><TermName term={terms[step.term]} /></span>
            <span class="value" class:bonus={!step.isYaku}>{stepValue(step)}</span>
          </h3>
          <p>
            {t(step.caption)}
            {#if !step.isYaku}<em>({t(ui.notYaku)})</em>{/if}
          </p>
          <div class="evidence">
            {#if step.badge}
              <span class="badge">
                {#if step.badge === 'riichi-stick'}<span class="stick" aria-hidden="true"
                  ></span>{/if}
                {t(badgeLabels[step.badge])}
              </span>
            {/if}
            {#if step.indicator}
              <span class="badge">
                {t(ui.indicator)}
                {@render pointsAt(step.indicator, true)}
              </span>
            {/if}
            {#if step.rows}
              <div class="rows">
                {#each step.rows as row, rowIndex (rowIndex)}
                  <span class="tiles">
                    {#each row as tile, index (index)}<Tile {tile} />{/each}
                  </span>
                {/each}
              </div>
            {/if}
          </div>
          {#if crossedOut.length > 0}
            <div class="crossed" role="group" aria-label={t(ui.crossedOut)}>
              {#each crossedOut as crossed, index (index)}
                {#if crossed.kind === 'action'}
                  <s class="action">{crossed.action}</s>
                {:else}
                  <span class="tiles">
                    {#each crossed.tiles as tile, tileIndex (tileIndex)}
                      <Tile {tile} state="crossed" />
                    {/each}
                  </span>
                {/if}
              {/each}
            </div>
          {/if}
        {:else if showsFu}
          <h3>
            <span><TermName term={terms.fu} /></span>
            <span class="value">{result.fu} fu</span>
          </h3>
          <ul class="fu-list">
            {#each generalChips as chip (chip.label.en)}
              <li class="fu-chip">+{chip.fu} {t(chip.label)}</li>
            {/each}
          </ul>
          <p>
            {t(fuTexts[explanation.fuRounding], { raw: explanation.rawFu, fu: result.fu })}
          </p>
        {:else}
          <h3>
            <span class="sum">
              {handValue(result)}
            </span>
            <span class="value">
              {t(ui.points, { points: formatNumber(result.payment.total) })}
            </span>
          </h3>
          <p>{paymentText}</p>
          {#if result.yakuman === 0}
            <ScoreTable
              compact
              winner={{ by: input.by, dealer: input.seatWind === 0, players: input.players }}
              lit={{ han: result.han, fu: result.fu }}
            />
          {/if}
        {/if}
      </div>
    {/key}

    <ol class="steps" aria-label={t(ui.winSteps)}>
      {#each explanation.steps as listed, index (index)}
        <li>
          <button
            type="button"
            aria-current={index === position ? 'step' : undefined}
            onclick={() => (position = index)}
          >
            <span><TermName term={terms[listed.term]} /></span>
            <strong>{stepValue(listed)}</strong>
          </button>
        </li>
      {/each}
      {#if hasFuStep}
        <li>
          <button
            type="button"
            aria-current={showsFu ? 'step' : undefined}
            onclick={() => (position = explanation.steps.length)}
          >
            <span><TermName term={terms.fu} /></span>
            <strong>{result.fu} fu</strong>
          </button>
        </li>
      {/if}
      <li>
        <button
          type="button"
          aria-current={showsTotal ? 'step' : undefined}
          onclick={() => (position = totalAt)}
        >
          <span>{t(ui.total)}</span>
          <strong>{formatNumber(result.payment.total)}</strong>
        </button>
      </li>
    </ol>
  </div>

  <div class="controls">
    <button class="button" type="button" disabled={position === 0} onclick={() => position--}>
      {t(ui.back)}
    </button>
    <button class="button" type="button" onclick={replay}>{t(ui.replay)}</button>
    <button class="button primary" type="button" disabled={showsTotal} onclick={() => position++}>
      {t(ui.next)}
    </button>
  </div>
</section>

<style>
  .breakdown {
    display: grid;
    gap: 1rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: 0.75rem;
    background: var(--surface);
    container-type: inline-size;
  }

  .hand {
    display: flex;
    flex-wrap: wrap;
    gap: 1.4rem 0.8rem;
    justify-content: center;
    padding-block: 0.4rem 1.1rem;
  }

  .block {
    display: grid;
    gap: 1.2rem;
    justify-items: center;
    align-content: start;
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

  .stage {
    display: grid;
    gap: 0.6rem;
    align-content: start;
    min-height: 15rem;
  }

  @media (max-height: 34rem), (orientation: portrait) and (max-width: 40rem) {
    .stage {
      min-height: 9rem;
    }
  }

  h3,
  p {
    margin: 0;
  }

  h3 {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 0.75rem;
    align-items: baseline;
    font-size: 1.15rem;
    font-weight: 400;
  }

  .sum {
    font-weight: 700;
  }

  .value {
    margin-left: auto;
    padding: 0.1rem 0.6rem;
    border-radius: 999px;
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 800;
  }

  .value.bonus {
    border: 2px solid var(--accent);
    background: none;
    color: var(--text);
  }

  em {
    color: var(--muted);
    font-style: normal;
  }

  .evidence,
  .crossed {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem 0.9rem;
    align-items: center;
  }

  .crossed {
    animation: appear 300ms ease-out 350ms backwards;
  }

  @keyframes appear {
    from {
      opacity: 0;
    }
  }

  .badge {
    display: inline-flex;
    gap: 0.5rem;
    align-items: center;
    padding: 0.3rem 0.7rem;
    border: 1px solid var(--accent);
    border-radius: 0.5rem;
    font-weight: 600;
  }

  .stick {
    width: 4.5rem;
    height: 0.55rem;
    border-radius: 999px;
    background: radial-gradient(circle, #c8201f 0 0.16rem, #f7f3e8 0.18rem);
    box-shadow: 0 0 0 1px rgb(0 0 0 / 0.25);
  }

  .rows {
    display: grid;
    gap: 3px;
    padding: 0.4rem;
    border-radius: 0.4rem;
    background: var(--background);
    animation: gather 420ms ease-out backwards;
  }

  @keyframes gather {
    from {
      transform: translateY(-1.5rem);
      opacity: 0;
    }
  }

  .action {
    padding: 0.2rem 0.7rem;
    border: 1px solid var(--line);
    border-radius: 0.4rem;
    color: var(--muted);
    text-decoration-color: var(--danger);
    text-decoration-thickness: 3px;
  }

  .fu-chip {
    padding: 0.15rem 0.55rem;
    border-radius: 999px;
    background: var(--background);
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .fu-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .dora {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 2rem;
    justify-content: center;
  }

  .dora:not(:has(.indicators)) {
    display: none;
  }

  .indicators {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    align-items: center;
    font-weight: 600;
  }

  .pair {
    display: inline-flex;
    gap: 0.4rem;
    align-items: center;
  }

  .columns {
    display: grid;
    gap: 1rem 1.5rem;
  }

  @container (min-width: 38rem) {
    .columns {
      grid-template-columns: minmax(16rem, 1fr) 1.5fr;
    }

    .steps {
      grid-row: 1;
    }
  }

  .steps {
    align-self: start;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .steps button {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 2.6rem;
    padding: 0.3rem 0.7rem;
    border: 0;
    border-bottom: 1px solid var(--line);
    border-left: 4px solid transparent;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  .steps strong {
    white-space: nowrap;
  }

  .steps [aria-current] {
    border-left-color: var(--accent);
    background: var(--background);
  }

  .controls {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 0.5rem;
  }
</style>
