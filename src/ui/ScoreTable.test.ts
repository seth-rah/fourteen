import { render, screen, within } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import ScoreTable from './ScoreTable.svelte';

const rowsOf = (heading: RegExp) => {
  const group = screen
    .getAllByRole('rowgroup')
    .find((rows) => within(rows).queryByRole('rowheader', { name: heading }))!;
  return within(group).getAllByRole('row');
};

const cellsOf = (row: HTMLElement) =>
  within(row)
    .getAllByRole('cell')
    .map((cell) => cell.textContent!.replace(/\s+/g, ' ').trim());

it('shows dealer and non-dealer, Ron and Tsumo at once', () => {
  render(ScoreTable, { players: 4 });
  const [ron, tsumo] = rowsOf(/^30 fu/);
  expect(cellsOf(ron!)).toEqual(
    ['11,600', '5,800', '2,900', '1,500', '1,000', '2,000', '3,900', '7,700'].map(
      (points) => `Ron ${points}`,
    ),
  );
  expect(cellsOf(tsumo!)).toEqual([
    'Tsumo 3,900 all',
    'Tsumo 2,000 all',
    'Tsumo 1,000 all',
    'Tsumo 500 all',
    'Tsumo 300 / 500',
    'Tsumo 500 / 1,000',
    'Tsumo 1,000 / 2,000',
    'Tsumo 2,000 / 3,900',
  ]);

  const [limitRon, limitTsumo] = rowsOf(/Haneman/);
  expect(cellsOf(limitRon!)).toEqual(['Ron 18,000', 'Ron 12,000']);
  expect(cellsOf(limitTsumo!)).toEqual(['Tsumo 6,000 all', 'Tsumo 3,000 / 6,000']);
});

it.each([
  { lit: { han: 2, fu: 30, by: 'tsumo', dealer: false }, value: '500 / 1,000' },
  { lit: { han: 3, fu: 40, by: 'ron', dealer: true }, value: '7,700' },
  { lit: { han: 7, fu: 30, by: 'ron', dealer: false }, value: '12,000' },
] as const)('points out only $value for the win it belongs to', ({ lit, value }) => {
  render(ScoreTable, { players: 4, lit });
  expect(screen.getByRole('cell', { current: true })).toHaveTextContent(value);
});

it('still shows a win with more fu than the table lists', () => {
  render(ScoreTable, {
    players: 4,
    lit: { han: 4, fu: 120, by: 'ron', dealer: false },
    compact: true,
  });
  expect(screen.getByRole('cell', { current: true })).toHaveTextContent('8,000');
});
