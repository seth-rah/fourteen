<script lang="ts">
  import { formatNumber, t } from '../../app/language.svelte';
  import { terms } from '../../content/terms';
  import { ui } from '../../content/ui';
  import type { Seat, Win } from '../../engine/state';
  import type { PlayerCount } from '../../engine/tiles';
  import { explainWin } from '../../explain/explainWin';
  import TermName from '../../ui/TermName.svelte';
  import ExplainedHand from '../../ui/ExplainedHand.svelte';
  import { handValue, stepValue } from '../../ui/winStepLabels';
  import { positionNames, positionOf } from '../../content/positions';
  import { winMethod } from './seats';

  interface Props {
    wins: Win[];
    viewer: Seat;
    players: PlayerCount;
    onfinish: () => void;
  }

  let { wins, viewer, players, onfinish }: Props = $props();

  const CALL_TIME = 1500;
  const LINE_TIME = 1300;
  const TOTAL_TIME = 2600;

  let winIndex = $state(0);
  /** Nothing is listed while the winner calls; one more than all steps shows the total. */
  let listed = $state(0);

  const win = $derived(wins[winIndex]!);
  const position = $derived(positionOf(win.seat, viewer, players));
  const name = $derived(t(positionNames[position]));
  const explanation = $derived(explainWin(win.result));
  const steps = $derived(explanation.steps);
  const isCalling = $derived(listed === 0);
  const showsTotal = $derived(listed > steps.length);

  function advance() {
    if (!showsTotal) {
      listed++;
    } else if (winIndex + 1 < wins.length) {
      winIndex++;
      listed = 0;
    } else {
      onfinish();
    }
  }

  function timeFor(line: number): number {
    if (line === 0) return CALL_TIME;
    return line > steps.length ? TOTAL_TIME : LINE_TIME;
  }

  $effect(() => {
    const timer = setTimeout(advance, timeFor(listed));
    return () => clearTimeout(timer);
  });
</script>

<section class="show" class:opaque={!isCalling} aria-label={t(ui.win)}>
  {#key winIndex}
    {#if isCalling}
      <p class="call {position}" role="status">
        <strong>{win.from === undefined ? 'Tsumo' : 'Ron'}</strong>
        <span>{name}</span>
      </p>
    {:else}
      <h2>{name}: {winMethod(win.from, viewer, players)}</h2>
      {#key listed}
        <ExplainedHand {explanation} input={win.result.input} step={steps[listed - 1]} />
      {/key}
      <div class="count" role="status">
        <ol>
          {#each steps.slice(0, listed) as step, index (index)}
            <li>
              <span><TermName term={terms[step.term]} /></span>
              <strong>{stepValue(step)}</strong>
            </li>
          {/each}
        </ol>
        {#if showsTotal}
          <p class="total">
            <span>{handValue(win.result)}</span>
            <strong>
              {t(ui.points, { points: formatNumber(win.result.payment.total) })}
            </strong>
          </p>
        {/if}
      </div>
    {/if}
  {/key}
  <button type="button" class="button" onclick={onfinish}>{t(ui.skip)}</button>
</section>

<style>
  .show {
    position: absolute;
    inset: 0;
    z-index: 4;
    display: grid;
    align-content: safe center;
    justify-items: center;
    gap: 0.4rem;
    padding: 0.5rem 1rem;
    overflow: auto;
  }

  .opaque {
    background: color-mix(in srgb, var(--felt) 94%, transparent);
  }

  h2,
  p {
    margin: 0;
  }

  h2 {
    display: grid;
    align-items: center;
    min-height: 2.75rem;
    font-size: 1.2rem;
  }

  .call {
    position: absolute;
    display: grid;
    justify-items: center;
    padding: 0.3rem 2rem 0.6rem;
    border-radius: 1rem;
    background: var(--accent);
    color: var(--on-accent);
    font-size: 1.1rem;
    font-weight: 600;
    animation: call-in 350ms cubic-bezier(0.2, 1.6, 0.4, 1);
    translate: -50% -50%;
  }

  .call strong {
    font-size: clamp(2.5rem, 12cqh, 6rem);
    line-height: 1.1;
  }

  .call.bottom {
    top: 66%;
    left: 50%;
  }

  .call.top {
    top: 22%;
    left: 50%;
  }

  .call.left {
    top: 44%;
    left: 28%;
  }

  .call.right {
    top: 44%;
    left: 72%;
  }

  @keyframes call-in {
    from {
      opacity: 0;
      transform: scale(0.3);
    }
  }

  .count {
    display: grid;
    gap: 0.5rem;
    justify-items: center;
    align-content: start;
    width: 100%;
    min-height: 12.5rem;
  }

  ol {
    display: grid;
    grid-template-rows: repeat(5, auto);
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 28rem);
    gap: 0.2rem 2rem;
    justify-content: center;
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    gap: 1rem;
    align-items: baseline;
    justify-content: space-between;
    animation: line-in 250ms ease-out;
  }

  li strong {
    white-space: nowrap;
  }

  @keyframes line-in {
    from {
      opacity: 0;
      transform: translateX(-1.5rem);
    }
  }

  .total {
    display: flex;
    flex-wrap: wrap;
    gap: 0 1.2rem;
    align-items: baseline;
    justify-content: center;
    padding: 0.2rem 1.2rem;
    border-radius: 0.6rem;
    background: var(--accent);
    color: var(--on-accent);
    font-size: 1.1rem;
    animation: call-in 350ms cubic-bezier(0.2, 1.6, 0.4, 1);
  }

  .total strong {
    font-size: 1.5rem;
  }

  .button {
    position: absolute;
    top: 0.5rem;
    right: max(0.5rem, env(safe-area-inset-right));
  }

  @container (max-height: 30rem) {
    .show {
      --tile-scale: 0.85;
      gap: 0.2rem;
    }

    .count {
      gap: 0.3rem;
      font-size: 0.9rem;
      line-height: 1.3;
    }
  }
</style>
