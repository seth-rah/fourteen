<script lang="ts">
  import { formatNumber, t } from '../app/language.svelte';
  import { limitNames } from '../content/limitNames';
  import { ui } from '../content/ui';
  import { inFu, inHan } from '../content/units';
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
    /** The win to light up. */
    lit?: TableWinner & { han: number; fu: number };
    /** Shows only the rows around the lit win. */
    compact?: boolean;
  }

  let { lit, compact = false }: Props = $props();

  const LINES = ['ron', 'tsumo'] as const;
  const COLUMNS = [
    ...TABLE_HAN.toReversed().map((han) => ({ han, dealer: true })),
    ...TABLE_HAN.map((han) => ({ han, dealer: false })),
  ];
  const DEALER_COLUMNS = COLUMNS.slice(0, TABLE_HAN.length);
  const OTHER_COLUMNS = COLUMNS.slice(TABLE_HAN.length);
  type Column = (typeof COLUMNS)[number];
  type Line = (typeof LINES)[number];
  type LimitRow = (typeof LIMIT_ROWS)[number];

  const isLimit = $derived(lit !== undefined && lit.han >= LIMIT_ROWS[0]!.han);
  const fuRows = $derived.by((): readonly number[] => {
    if (!compact || !lit) return TABLE_FU;
    if (isLimit) return [];
    const litRow = TABLE_FU.findIndex((fu) => fu === lit.fu);
    if (litRow < 0) return [lit.fu];
    return TABLE_FU.filter((_, row) => Math.abs(row - litRow) <= 1);
  });

  /** The half of a compact table that has nothing to do with the win. */
  const isAside = (dealer: boolean) => compact && lit !== undefined && lit.dealer !== dealer;

  const isLitSide = (by: Line, dealer: boolean) => lit?.by === by && lit.dealer === dealer;

  const rangeOf = ({ han, upTo, name }: LimitRow) =>
    `${han}${upTo ? `–${upTo}` : ''}${name === 'yakuman' ? '+' : ''}`;

  const isLitLimit = ({ han, upTo = han }: LimitRow) =>
    lit !== undefined && lit.han >= han && (lit.han <= upTo || han === LIMIT_ROWS.at(-1)!.han);

  function describe(payment: Payment): string {
    if (payment.by === 'ron') return formatNumber(payment.total);
    const { fromDealer, fromOther } = payment;
    if (fromDealer === 0) return t(ui.fromAll, { points: formatNumber(fromOther) });
    return `${formatNumber(fromOther)} / ${formatNumber(fromDealer)}`;
  }
</script>

{#snippet value(by: Line, text: string, isLit: boolean, isMuted = false, isLeftOut = false)}
  <td
    class={by}
    class:lit={isLit}
    class:muted={isMuted}
    class:aside={isLeftOut}
    aria-current={isLit || undefined}
  >
    <span class="visually-hidden">{by === 'ron' ? 'Ron' : 'Tsumo'}</span>
    {text}
  </td>
{/snippet}

{#snippet fuCells(by: Line, fu: number, columns: Column[])}
  {#each columns as { han, dealer } (han)}
    {@const cell = tableCell(han, fu, { by, dealer })}
    {@render value(
      by,
      cell ? describe(cell.payment) : '–',
      isLitSide(by, dealer) && lit?.han === han && lit.fu === fu,
      Boolean(cell?.limit),
      isAside(dealer),
    )}
  {/each}
{/snippet}

{#snippet limitCell(by: Line, row: LimitRow, dealer: boolean)}
  {@render value(
    by,
    describe(limitPayment(row.han, { by, dealer })),
    isLitSide(by, dealer) && isLitLimit(row),
  )}
{/snippet}

{#snippet lines()}
  <span class="line">Ron</span>
  <span class="line">Tsumo</span>
{/snippet}

<div class="tables">
  {#if fuRows.length > 0}
    <table>
      <caption class="visually-hidden">{t(ui.scoreTable)}</caption>
      <thead>
        <tr>
          <th class:aside={isAside(true)} scope="colgroup" colspan={TABLE_HAN.length}>
            {t(ui.dealer)}
          </th>
          <th class="middle" rowspan="2">{@render lines()}</th>
          <th class:aside={isAside(false)} scope="colgroup" colspan={TABLE_HAN.length}>
            {t(ui.nonDealer)}
          </th>
        </tr>
        <tr>
          {#each COLUMNS as { han, dealer }, index (index)}<th
              class:aside={isAside(dealer)}
              scope="col"
            >
              {t(inHan(han))}
            </th>{/each}
        </tr>
      </thead>
      {#each fuRows as fu (fu)}
        <tbody>
          {#each LINES as by (by)}
            <tr>
              {@render fuCells(by, fu, DEALER_COLUMNS)}
              {#if by === 'ron'}<th class="middle" scope="rowgroup" rowspan="2">
                  {t(inFu(fu))}
                </th>{/if}
              {@render fuCells(by, fu, OTHER_COLUMNS)}
            </tr>
          {/each}
        </tbody>
      {/each}
    </table>
  {/if}
  {#if !compact || isLimit}
    <table>
      <caption class="visually-hidden">{t(ui.limits)}</caption>
      <thead>
        <tr>
          <th scope="col">{t(ui.dealer)}</th>
          <th class="middle">{@render lines()}</th>
          <th scope="col">{t(ui.nonDealer)}</th>
        </tr>
      </thead>
      {#each LIMIT_ROWS as row (row.name)}
        <tbody>
          {#each LINES as by (by)}
            <tr>
              {@render limitCell(by, row, true)}
              {#if by === 'ron'}
                <th class="middle" scope="rowgroup" rowspan="2">
                  {t(limitNames[row.name])}
                  <span class="line">
                    {t(inHan(rangeOf(row)))}
                  </span>
                </th>
              {/if}
              {@render limitCell(by, row, false)}
            </tr>
          {/each}
        </tbody>
      {/each}
    </table>
  {/if}
</div>

<style>
  .tables {
    display: grid;
    gap: 1rem;
    container-type: inline-size;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    font-size: clamp(0.7rem, 2.6cqw, 1rem);
    font-variant-numeric: tabular-nums;
    line-height: 1.25;
  }

  th,
  td {
    padding: 0.3em 0.1em;
    border: 1px solid var(--line);
    text-align: center;
  }

  th {
    background: var(--surface);
    font-weight: 600;
  }

  .middle {
    border-inline: 2px solid var(--muted);
  }

  .line {
    display: block;
    color: var(--muted);
    font-size: 0.9em;
  }

  .ron {
    border-top: 2px solid var(--muted);
  }

  .tsumo {
    border-top: 1px dashed var(--line);
    background: color-mix(in srgb, var(--surface) 55%, transparent);
  }

  @container (max-width: 26rem) {
    .aside {
      display: none;
    }
  }

  .muted {
    color: var(--muted);
  }

  .lit {
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 800;
  }
</style>
