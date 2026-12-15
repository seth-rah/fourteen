<script lang="ts">
  import { formatNumber, t } from '../app/language.svelte';
  import { limitNames } from '../content/limitNames';
  import { ui } from '../content/ui';
  import type { Payment } from '../engine/points';
  import {
    LIMIT_ROWS,
    limitPayment,
    TABLE_FU,
    TABLE_HAN,
    tableCell,
    type TableWinner,
  } from '../engine/scoreTable';

  interface Props {
    winner: TableWinner;
    /** The cell to light up. */
    lit?: { han: number; fu: number };
    /** Shows only the rows around the lit cell. */
    compact?: boolean;
  }

  let { winner, lit, compact = false }: Props = $props();

  const isLimit = $derived(lit !== undefined && lit.han >= LIMIT_ROWS[0]!.han);
  const litRow = $derived(TABLE_FU.findIndex((fu) => fu === lit?.fu));
  const fuRows = $derived.by(() => {
    if (!compact) return TABLE_FU;
    if (isLimit) return [];
    return TABLE_FU.filter((_, row) => Math.abs(row - litRow) <= 1);
  });

  const isLitLimit = ({ han, upTo = han }: (typeof LIMIT_ROWS)[number]) =>
    lit !== undefined && lit.han >= han && (lit.han <= upTo || han === LIMIT_ROWS.at(-1)!.han);

  function describe(payment: Payment): string {
    if (payment.by === 'ron') return formatNumber(payment.total);
    const { fromDealer, fromOther } = payment;
    if (fromDealer === 0) return `${formatNumber(fromOther)} ×${winner.players - 1}`;
    return `${formatNumber(fromOther)} / ${formatNumber(fromDealer)}`;
  }
</script>

<div class="scroller">
  {#if fuRows.length > 0}
    <table>
      <caption class="visually-hidden">{t(ui.scoreTable)}</caption>
      <thead>
        <tr>
          <td></td>
          {#each TABLE_HAN as han (han)}<th scope="col">{han} han</th>{/each}
        </tr>
      </thead>
      <tbody>
        {#each fuRows as fu (fu)}
          <tr>
            <th scope="row">{fu} fu</th>
            {#each TABLE_HAN as han (han)}
              {@const cell = tableCell(han, fu, winner)}
              {@const isLit = lit?.han === han && lit.fu === fu}
              <td class:lit={isLit} class:limit={cell?.limit} aria-current={isLit || undefined}>
                {cell ? describe(cell.payment) : '–'}
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
  {#if !compact || isLimit}
    <table>
      <caption class="visually-hidden">{t(ui.scoreTable)}</caption>
      <tbody>
        {#each LIMIT_ROWS as row (row.name)}
          <tr>
            <th scope="row">{limitNames[row.name]}</th>
            <td>
              {row.han}{row.upTo ? `–${row.upTo}` : ''}{row.name === 'yakuman' ? '+' : ''} han
            </td>
            <td class:lit={isLitLimit(row)} aria-current={isLitLimit(row) || undefined}>
              {describe(limitPayment(row.han, winner))}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>

<style>
  .scroller {
    display: grid;
    gap: 0.75rem;
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 0.35rem 0.5rem;
    border: 1px solid var(--line);
    text-align: right;
    white-space: nowrap;
  }

  th {
    background: var(--surface);
    color: var(--muted);
    font-weight: 600;
  }

  .limit {
    color: var(--muted);
  }

  .lit {
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 800;
  }
</style>
