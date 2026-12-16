import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { parseRichText } from '../../content/richText';
import { bestArrangement, isFinishable, shapeKind } from '../../engine/arrangement';
import { createRng } from '../../engine/rng';
import { scoreReadings, scoreWin } from '../../engine/score';
import { shanten, waits } from '../../engine/shape';
import { parseTiles } from '../../engine/tiles';
import type { BlockCard, Card, QuestionCard } from './card';
import { drills } from './drills';

const CARDS = 1000;
const RARE_CASE_CARDS = 4000;
const RAREST_CASE_CARDS = 12_000;

const isQuestion = (card: Card): card is QuestionCard => 'options' in card;

const questionDrills = drills.filter(({ id }) => id !== 'blocks');

describe.each(questionDrills)('$id', ({ makeCard }) => {
  it('always has three different answers and an explanation in both languages', () => {
    const rng = createRng(7);
    for (let index = 0; index < CARDS; index++) {
      const card = makeCard(rng, index % 2 === 1) as QuestionCard;
      for (const language of ['en', 'de'] as const) {
        const answers = card.options.map((option) =>
          'tiles' in option ? option.tiles : option.label[language],
        );
        expect(new Set(answers).size, answers.join()).toBe(3);
        expect(card.why[language].length).toBeGreaterThan(0);
        expect(() => parseRichText(card.why[language])).not.toThrow();
      }
    }
  }, 60_000);
});

const cardsOf = (id: string, count = CARDS) => {
  const rng = createRng(11);
  const { makeCard } = drills.find((drill) => drill.id === id)!;
  return Array.from({ length: count }, (_, index) => makeCard(rng, index % 2 === 1)).filter(
    isQuestion,
  );
};

const tilesOf = ({ tiles }: QuestionCard) => parseTiles(tiles![0]!.replaceAll('|', ''));

it('asks for a tile that completes the hand, and only one answer does', () => {
  const cards = cardsOf('hands', RARE_CASE_CARDS).filter(({ question }) =>
    question.en.includes('completes'),
  );
  expect(cards.length).toBeGreaterThan(100);
  for (const card of cards) {
    const hand = tilesOf(card);
    const waiting = waits(hand, 4);
    const completes = card.options.map(
      (option) => 'tiles' in option && waiting.some((type) => type === option.tiles),
    );
    expect(completes).toEqual([true, false, false]);
    for (const option of card.options.slice(1)) {
      const added = 'tiles' in option ? [...hand, ...parseTiles(option.tiles)] : [];
      expect(shanten(added), `${card.tiles} with ${added.at(-1)}`).toBeGreaterThanOrEqual(0);
    }
  }
}, 60_000);

it('asks about winning hands only with full hands', () => {
  for (const card of cardsOf('hands')) expect([13, 14]).toContain(tilesOf(card).length);
});

it('makes block cards that end in a full hand with exactly one pair', () => {
  const { makeCard } = drills.find(({ id }) => id === 'blocks')!;
  const rng = createRng(5);
  for (let index = 0; index < 200; index++) {
    const isHard = index % 2 === 1;
    const { blocks: hand } = makeCard(rng, isHard) as BlockCard;
    const arrangement = bestArrangement(hand);
    const { blocks, missing } = arrangement;
    expect(isFinishable(arrangement)).toBe(true);
    expect(hand).toHaveLength(13);
    expect(missing).toBeLessThanOrEqual(isHard ? 2 : 1);
    expect(blocks.filter((block) => shapeKind(block) === 'pair')).toHaveLength(1);
  }
}, 60_000);

it('asks only for tiles that cannot be counted when the marks are off', () => {
  for (const { tiles, options } of cardsOf('reading')) {
    expect(tiles!.join()).toMatch(/^\d[mz]$/);
    for (const option of options) {
      expect('label' in option && option.label.en).not.toMatch(/ (Pin|Sou)$/);
    }
  }
});

it('counts the missing tiles correctly', () => {
  for (const card of cardsOf('hands')) {
    if (!card.question.en.includes('missing')) continue;
    const [right] = card.options;
    expect('label' in right && Number(right.label.en)).toBe(shanten(tilesOf(card)) + 1);
  }
});

it('never calls a yaku wrong that another reading of the hand contains', () => {
  const twins = cardsOf('yaku', RAREST_CASE_CARDS)
    .filter(({ win }) => win)
    .filter(({ win, options }) =>
      options
        .slice(1)
        .some(
          (option) =>
            'label' in option &&
            option.label.en.startsWith('Iipeikou') &&
            scoreReadings(win!.input).some(({ reading }) =>
              reading.yaku.some(({ name }) => name === 'iipeiko'),
            ),
        ),
    );
  expect(twins).toEqual([]);
}, 60_000);

it('says why an open hand without extra fu counts as 30', () => {
  const lifted = cardsOf('fu', RARE_CASE_CARDS).filter(
    ({ win }) => win!.fu === 30 && win!.reading.rawFu === 20,
  );
  expect(lifted.length).toBeGreaterThan(0);
  for (const { why } of lifted) expect(why.en).toMatch(/open hand counts as at least 30/);
});

it('asks for the han and fu that scoring gives', () => {
  for (const { win, options } of cardsOf('han')) {
    expect(options[0]).toMatchObject({ label: { en: `${scoreWin(win!.input)!.han} han` } });
  }
  for (const { win, options, why } of cardsOf('fu')) {
    const { fu } = scoreWin(win!.input)!;
    expect(options[0]).toMatchObject({ label: { en: `${fu} fu` } });
    const [terms, sum] = why.en.split(/ = |, /);
    const added = terms!.split(' + ').reduce((total, part) => total + Number(part), 0);
    expect(added, why.en).toBe(Number(sum));
  }
});

describe('a round', () => {
  beforeEach(async () => {
    vi.resetModules();
    localStorage.clear();
    document.body.innerHTML = '';
    history.replaceState(null, '', '/#/drills/tiles');
    const { default: App } = await import('../../App.svelte');
    const { render } = await import('@testing-library/svelte');
    render(App);
  });

  async function answer(isRight: boolean): Promise<string> {
    const shown = screen.getAllByRole('img').at(0)!.getAttribute('aria-label')!;
    const answers = within(screen.getByRole('group', { name: 'Answers' })).getAllByRole('button');
    await userEvent.click(
      answers.find((option) => (option.textContent.trim() === shown) === isRight)!,
    );
    expect(screen.getByText(isRight ? 'Right.' : 'Not quite.')).toBeVisible();
    expect(screen.getByText(new RegExp(`= ${shown}`))).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    return shown;
  }

  it('brings a missed card back at the end and keeps the best score', async () => {
    const missed = await answer(false);
    for (let card = 1; card < 10; card++) await answer(true);
    expect(screen.getByText(/Once more/)).toBeVisible();
    expect(await answer(true)).toBe(missed);
    expect(screen.getByRole('status')).toHaveTextContent('9 of 10 right at the first try.');
    await userEvent.click(screen.getByRole('link', { name: 'All drills' }));
    expect(await screen.findByRole('link', { name: /Learning tiles.*Best\s*9\/10/ })).toBeVisible();
  });
});
