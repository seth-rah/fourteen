<script lang="ts">
  import { formatNumber, t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import type { Seat, Standing } from '../../engine/state';
  import type { PlayerCount } from '../../engine/tiles';
  import { positionNames, positionOf } from '../../content/positions';

  interface Props {
    standings: Standing[];
    viewer: Seat;
    players: PlayerCount;
  }

  let { standings, viewer, players }: Props = $props();

  const ranked = $derived([...standings].sort((a, b) => a.place - b.place));
  const signed = (score: number) => `${score > 0 ? '+' : ''}${formatNumber(score)}`;
</script>

<h2>{t(ui.matchResult)}</h2>
<table>
  <thead>
    <tr>
      <th scope="col">{t(ui.place)}</th>
      <th scope="col"><span class="visually-hidden">{t(ui.players)}</span></th>
      <th scope="col">{t(ui.pointTotal)}</th>
      <th scope="col">{t(ui.result)}</th>
    </tr>
  </thead>
  <tbody>
    {#each ranked as { seat, place, points, score } (seat)}
      <tr class:own={seat === viewer}>
        <td>{place}.</td>
        <th scope="row">{t(positionNames[positionOf(seat, viewer, players)])}</th>
        <td>{formatNumber(points)}</td>
        <td>{signed(score)}</td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table {
    width: min(100%, 28rem);
    margin-block: 1rem;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 0.6rem 0.4rem;
    border-bottom: 1px solid var(--line);
    text-align: right;
  }

  tbody th,
  td:first-child,
  th:first-child {
    text-align: left;
  }

  .own {
    background: var(--surface);
    font-weight: 700;
  }
</style>
