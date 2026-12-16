<script lang="ts">
  import type { Snippet } from 'svelte';
  import { formatNumber, t } from '../../app/language.svelte';
  import { shortTermName, terms } from '../../content/terms';
  import { ui } from '../../content/ui';
  import type { HandEnd, MatchState, Seat } from '../../engine/state';
  import { codeOf } from '../../engine/tiles';
  import Hand from '../../ui/Hand.svelte';
  import RichText from '../../ui/RichText.svelte';
  import WinBreakdown from '../../ui/WinBreakdown.svelte';
  import { positionNames, positionOf } from '../../content/positions';
  import { winMethod } from './seats';

  interface Props {
    end: HandEnd;
    state: MatchState;
    viewer: Seat;
    /** Shown below the points. */
    children?: Snippet;
    /** Leads on; stays in view while the result is scrolled. */
    action: Snippet;
  }

  let { end, state: match, viewer, children, action }: Props = $props();

  const players = $derived(match.rules.players);
  const nameOf = (seat: Seat) => t(positionNames[positionOf(seat, viewer, players)]);
  const outcome = $derived(end.outcome);

  const signed = (value: number) => (value > 0 ? `+${formatNumber(value)}` : formatNumber(value));
</script>

<div class="result">
  {#if outcome.type === 'win'}
    {#each outcome.wins as { seat, from, result } (seat)}
      <h2>
        {nameOf(seat)}: {winMethod(from, viewer, players)}
      </h2>
      <WinBreakdown {result} />
    {/each}
  {:else if outcome.type === 'exhaustive'}
    <h2>{shortTermName(terms.ryuukyoku)}</h2>
    <p><RichText text={ui.exhaustiveText} /></p>
    {#each outcome.tenpai as seat (seat)}
      <div class="tenpai">
        <span>{nameOf(seat)}</span>
        <Hand tiles={match.players[seat]!.hand.map(codeOf)} />
      </div>
    {:else}
      <p>{t(ui.nobodyTenpai)}</p>
    {/each}
  {:else if outcome.type === 'nagashi'}
    <h2>{outcome.seats.map(nameOf).join(', ')}: {shortTermName(terms['nagashi-mangan'])}</h2>
  {:else}
    <h2>{shortTermName(terms[outcome.reason])}</h2>
    <p>{t(ui.abortText)}</p>
  {/if}
  <table>
    <tbody>
      {#each end.changes as change, seat (seat)}
        <tr>
          <th scope="row">{nameOf(seat)}</th>
          <td class:gain={change > 0} class:loss={change < 0}>{signed(change)}</td>
          <td>{formatNumber(match.points[seat]!)}</td>
        </tr>
      {/each}
    </tbody>
  </table>
  {@render children?.()}
  <div class="action">{@render action()}</div>
</div>

<style>
  .result {
    max-width: 76rem;
    margin-inline: auto;
    padding: 0.5rem max(1rem, env(safe-area-inset-left)) 0;
  }

  .action {
    position: sticky;
    bottom: 0;
    z-index: 1;
    padding-block: 0.6rem;
    background: var(--background);
  }

  h2 {
    margin: 0.4rem 0 0.5rem;
    font-size: 1.3rem;
  }

  .tenpai {
    margin-bottom: 0.75rem;
  }

  table {
    width: min(100%, 26rem);
    margin-block: 1.25rem;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 0.5rem 0.4rem;
    border-bottom: 1px solid var(--line);
    text-align: right;
  }

  th {
    text-align: left;
  }

  .gain {
    color: var(--success);
    font-weight: 700;
  }

  .loss {
    color: var(--danger);
  }
</style>
