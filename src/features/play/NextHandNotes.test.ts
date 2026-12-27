import { screen, within } from '@testing-library/dom';
import { render } from '@testing-library/svelte';
import { beforeEach, expect, it } from 'vitest';
import { fill } from '../../content/fill';
import { nextHandTexts } from '../../content/nextHand';
import { sentenceNames } from '../../content/positions';
import type { Text } from '../../content/types';
import { wording } from '../../content/wording.testkit';
import { Table } from '../../engine/table.testkit';
import NextHandNotes from './NextHandNotes.svelte';

const JUNK = '147m258p369s1234z';
const DRAGON_WAIT = '234m345p678s55z66z';
const VIEWER = 0;

function notesAfter({ state, end }: Table): string[] {
  render(NextHandNotes, { state, end, viewer: VIEWER });
  return within(screen.getByRole('region', { name: nextHandTexts.title.en }))
    .getAllByRole('listitem')
    .map(({ textContent }) => textContent);
}

const lines = (...texts: Text[]) => texts.map((text) => expect.stringMatching(wording(text)));

const rightNeighbour = { who: sentenceNames.right };

const drawWith = (...hands: string[]) => new Table({ hands }).discardDrawnUntilHandEnds();

beforeEach(() => (document.body.innerHTML = ''));

it('says that the dealer stays after winning, and what Honba adds', () => {
  const table = new Table({ hands: [DRAGON_WAIT], draws: '5z' }).take(0, 'tsumo');
  expect(notesAfter(table)).toEqual(
    lines(nextHandTexts.dealerWon.own, fill(nextHandTexts.honbaUp, { n: 1, points: 300 })),
  );
});

it('names the next dealer after another player wins', () => {
  const table = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '5z' });
  table.discard('5z').take(1, 'ron');
  expect(notesAfter(table)).toEqual(lines(fill(nextHandTexts.dealerChanges.other, rightNeighbour)));
});

it('tells the player that they are the next dealer', () => {
  const table = drawWith(JUNK, JUNK, JUNK, JUNK);
  for (let hand = 0; hand < 2; hand++) {
    table.nextHand(table.state.script).discardDrawnUntilHandEnds();
  }
  const { state, end } = table;
  render(NextHandNotes, { state, end, viewer: 3 });
  expect(screen.getByText(wording(nextHandTexts.dealerChanges.own))).toBeVisible();
});

it('explains a draw with the dealer in Tenpai, and who pays', () => {
  expect(notesAfter(drawWith(DRAGON_WAIT, JUNK, JUNK, JUNK))).toEqual(
    lines(
      fill(nextHandTexts.tenpaiPayments, { points: '3,000' }),
      nextHandTexts.dealerReady.own,
      fill(nextHandTexts.honbaUp, { n: 1, points: 300 }),
    ),
  );
});

it('explains a draw without Tenpai, where nobody pays and the dealer changes', () => {
  expect(notesAfter(drawWith(JUNK, JUNK, JUNK, JUNK))).toEqual(
    lines(
      fill(nextHandTexts.dealerChanges.other, rightNeighbour),
      fill(nextHandTexts.honbaUp, { n: 1, points: 300 }),
    ),
  );
});

it('says that Honba goes back to 0 only when there was any', () => {
  const table = drawWith(JUNK, JUNK, JUNK, JUNK);
  table.nextHand({ hands: [JUNK, JUNK, DRAGON_WAIT, JUNK], draws: '5z' });
  table.discard('5z').take(2, 'ron');
  expect(notesAfter(table)).toEqual(
    lines(
      fill(nextHandTexts.dealerChanges.other, { who: sentenceNames.top }),
      nextHandTexts.honbaReset,
    ),
  );
});

it('says that the dealer stays when a hand is played again', () => {
  const table = new Table({ hands: [JUNK, JUNK, JUNK, JUNK] });
  for (let seat = 0; seat < 4; seat++) table.discard('1z').passAll();
  expect(notesAfter(table)).toEqual(
    lines(nextHandTexts.handReplayed.own, fill(nextHandTexts.honbaUp, { n: 1, points: 300 })),
  );
});

it('says why the match goes on after everyone was dealer', () => {
  const table = drawWith(JUNK, JUNK, JUNK, JUNK);
  for (let hand = 0; hand < 3; hand++) {
    table.nextHand(table.state.script).discardDrawnUntilHandEnds();
  }
  expect(notesAfter(table)).toEqual(
    lines(
      nextHandTexts.dealerChanges.own,
      fill(nextHandTexts.honbaUp, { n: 4, points: '1,200' }),
      fill(nextHandTexts.southRound, { target: '30,000' }),
    ),
  );
});
