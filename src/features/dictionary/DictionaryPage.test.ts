import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { dictionary } from '../../content/dictionary';
import { leadingName, terms, type TermId } from '../../content/terms';
import { levelNames, ui } from '../../content/ui';
import { startingWith, wording } from '../../content/wording.testkit';

async function openApp(url: string, width: 'wide' | 'narrow') {
  const { matchMedia } = window;
  vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
    Object.assign(matchMedia(query), { matches: width === 'wide' }),
  );
  history.replaceState(null, '', url);
  vi.resetModules();
  const { default: App } = await import('../../App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
}

const entriesIn = (category: string) =>
  dictionary.filter(({ categories }) => (categories as string[]).includes(category));
const nameOf = (id: TermId) => leadingName(terms[id]).en;

const list = () => screen.getByRole('list', { name: ui.results.en });
const link = (id: TermId) =>
  within(list())
    .getAllByRole('link')
    .find((candidate) => candidate.getAttribute('href') === `#/dictionary/${id}`)!;
const marked = () => list().querySelector('[aria-current]');
const openEntry = () => screen.getByRole('article');
const search = () => screen.getByRole('searchbox');
const chooseCategory = (name: string) => userEvent.click(screen.getByRole('radio', { name }));
const chooseLevel = (level: string) =>
  userEvent.selectOptions(screen.getByRole('combobox', { name: ui.level.en }), level);

async function expectOpen(id: TermId) {
  await vi.waitFor(() =>
    expect(within(openEntry()).getByRole('heading', { level: 1 })).toHaveTextContent(nameOf(id)),
  );
}

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
});
afterEach(() => vi.restoreAllMocks());

describe('the dictionary on a desktop', () => {
  it('opens with its first entry, marked in the list', async () => {
    await openApp('/#/dictionary', 'wide');
    const first = dictionary[0]!.id;
    await expectOpen(first);
    expect(marked()).toBe(link(first));
  });

  it('keeps the list, the search and the filters next to an entry', async () => {
    await openApp('/#/dictionary', 'wide');
    await userEvent.click(link('furiten'));
    await expectOpen('furiten');
    expect(marked()).toBe(link('furiten'));
    expect(within(list()).getAllByRole('link')).toHaveLength(dictionary.length);
    expect(search()).toBeVisible();
    expect(screen.getByRole('combobox', { name: ui.level.en })).toBeVisible();
  });

  it.each(['/#/dictionary', '/#/dictionary/furiten'])(
    'opens the first entry of a category that does not contain the open one: %s',
    async (url) => {
      await openApp(url, 'wide');
      await chooseCategory(ui.scoring.en);
      const first = entriesIn('scoring')[0]!.id;
      await expectOpen(first);
      expect(marked()).toBe(link(first));
    },
  );

  it('keeps the open entry when the category contains it', async () => {
    const [, second] = entriesIn('tiles');
    await openApp(`/#/dictionary/${second!.id}`, 'wide');
    await chooseCategory(ui.tiles.en);
    await expectOpen(second!.id);
    await chooseLevel(second!.level);
    await expectOpen(second!.id);
    expect(marked()).toBe(link(second!.id));
  });

  it('keeps an entry it opened by itself when the next category contains it', async () => {
    await openApp('/#/dictionary', 'wide');
    await chooseCategory(ui.scoring.en);
    const first = entriesIn('scoring')[0]!.id;
    await expectOpen(first);
    await chooseCategory(ui.all.en);
    await expectOpen(first);
  });

  it('opens the first entry of a level that does not contain the open one', async () => {
    await openApp('/#/dictionary/furiten', 'wide');
    await chooseLevel('niche');
    await expectOpen(dictionary.find(({ level }) => level === 'niche')!.id);
    expect(screen.getAllByText(levelNames.niche.en).length).toBeGreaterThan(1);
  });

  it.each(['/#/dictionary', '/#/dictionary/furiten'])(
    'keeps the open entry during a search, until another one is clicked: %s',
    async (url) => {
      await openApp(url, 'wide');
      const before = openEntry().textContent;
      await userEvent.type(search(), 'kokushi');
      expect(marked()).toBeNull();
      expect(openEntry().textContent).toBe(before);

      await userEvent.click(link('kokushi'));
      await expectOpen('kokushi');
      expect(marked()).toBe(link('kokushi'));
      expect(search()).toHaveValue('kokushi');
    },
  );

  it('keeps its list in the window on top of a lesson', async () => {
    await openApp('/#/learn/standard/sequences', 'wide');
    await userEvent.click(screen.getByRole('button', { name: startingWith(ui.lookUp) }));
    await userEvent.type(search(), 'furiten');
    await userEvent.click(link('furiten'));
    await expectOpen('furiten');
    expect(search()).toHaveValue('furiten');
    expect(link('furiten')).toHaveFocus();
    expect(location.hash).toBe('#/learn/standard/sequences');

    await chooseCategory(ui.scoring.en);
    await userEvent.clear(search());
    await expectOpen(entriesIn('scoring')[0]!.id);
    expect(location.hash).toBe('#/learn/standard/sequences');
  });
});

describe('the dictionary on a phone', () => {
  it('shows the list first, and then only the entry with a way back', async () => {
    await openApp('/#/dictionary', 'narrow');
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
    expect(marked()).toBeNull();

    await userEvent.click(link('furiten'));
    await expectOpen('furiten');
    expect(screen.queryByRole('list', { name: ui.results.en })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: wording(ui.allTerms) }));
    await vi.waitFor(() => expect(list()).toBeVisible());
  });

  it('returns to the row of the entry, but starts with the search when opened again', async () => {
    const scrolledTo = vi.fn<(row: Element) => void>();
    Element.prototype.scrollIntoView = function () {
      if (this.isConnected) scrolledTo(this);
    };
    await openApp('/#/dictionary/furiten', 'narrow');
    await userEvent.click(screen.getByRole('link', { name: wording(ui.allTerms) }));
    await vi.waitFor(() => expect(scrolledTo).toHaveBeenCalledOnce());
    expect(scrolledTo.mock.lastCall![0]).toHaveTextContent(nameOf('furiten'));

    await userEvent.type(search(), 'pinfu');
    await userEvent.clear(search());
    location.hash = '#/settings';
    await screen.findByRole('heading', { name: ui.settings.en });
    location.hash = '#/dictionary';
    await vi.waitFor(() => expect(list()).toBeVisible());
    expect(scrolledTo).toHaveBeenCalledOnce();
  });
});
