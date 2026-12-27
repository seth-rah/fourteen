import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { entryFor } from './content/dictionary';
import { learningNotice } from './content/learningNotice';
import { readWithoutMarks } from './content/shortcuts';
import { terms } from './content/terms';
import { tileMark } from './content/tileNames';
import { levelNames, ui } from './content/ui';
import { startingWith, wording } from './content/wording.testkit';

async function openApp(url = '/') {
  history.replaceState(null, '', url);
  vi.resetModules();
  const { adoptLanguageFromLink } = await import('./app/language.svelte');
  adoptLanguageFromLink();
  const { default: App } = await import('./App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
}

const whiteMark = tileMark('5z').en;

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
});

describe('language', () => {
  it('starts in English', async () => {
    await openApp();
    expect(screen.getByRole('link', { name: ui.settings.en })).toBeVisible();
  });

  it('switches menus to German and remembers it', async () => {
    await openApp();
    await userEvent.click(screen.getByRole('radio', { name: 'DE' }));
    expect(screen.getByRole('link', { name: ui.settings.de })).toBeVisible();

    document.body.innerHTML = '';
    await openApp();
    expect(screen.getByRole('link', { name: ui.settings.de })).toBeVisible();
  });

  it('opens in German from a shared German link', async () => {
    await openApp('/?lang=de');
    expect(screen.getByRole('link', { name: ui.settings.de })).toBeVisible();
  });
});

describe('the purpose of the app', () => {
  it('is stated on the front page and on every other one', async () => {
    await openApp('/#/');
    const notice = screen.getByRole('region', { name: wording(learningNotice.title) });
    expect(notice).toHaveTextContent(wording(learningNotice.text));

    document.body.innerHTML = '';
    await openApp('/#/yaku');
    expect(screen.getByText(learningNotice.appTag.en)).toBeVisible();
  });
});

describe('corner marks', () => {
  it('can be switched off', async () => {
    await openApp('/#/settings');
    expect(screen.getAllByText(whiteMark).length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('checkbox', { name: ui.tileMarks.en }));
    expect(screen.queryByText(whiteMark)).not.toBeInTheDocument();
  });
});

describe('saved data', () => {
  it('survives unreadable data and keeps a copy of it', async () => {
    localStorage.setItem('fourteen', '{broken');
    await openApp();
    expect(screen.getByRole('link', { name: ui.settings.en })).toBeVisible();
    expect(localStorage.getItem('fourteen.broken')).toBe('{broken');
  });
});

it('opens from a damaged link', async () => {
  await openApp('/#/dictionary/100%');
  expect(screen.getByRole('link', { name: ui.settings.en })).toBeVisible();
});

describe('the app in two tabs', () => {
  const saved = () => JSON.parse(localStorage.getItem('fourteen')!);

  function finishLessonInOtherTab() {
    const state = saved();
    state.progress.lessons.push('standard/meet-pin');
    localStorage.setItem('fourteen', JSON.stringify(state));
  }

  it.each([
    ['while both are open', () => new StorageEvent('storage', { key: 'fourteen' })],
    ['when the browser goes back', () => new PageTransitionEvent('pageshow', { persisted: true })],
  ])('keeps the progress made in the other one %s', async (_, announce) => {
    await openApp();
    await userEvent.click(screen.getByRole('radio', { name: 'DE' }));
    finishLessonInOtherTab();
    dispatchEvent(announce());
    await userEvent.click(screen.getByRole('radio', { name: 'EN' }));
    expect(saved().progress.lessons).toEqual(['standard/meet-pin']);
  });
});

describe('permission to keep the progress', () => {
  const persist = vi.fn(async () => true);
  const notice = () => screen.queryByRole('region', { name: ui.keepTitle.en });

  const useBrowser = (userAgent: string) =>
    vi.stubGlobal('navigator', {
      ...window.navigator,
      userAgent,
      storage: { persist, persisted: async () => false },
    });

  beforeEach(() => {
    persist.mockClear();
    useBrowser('Mozilla/5.0 (Windows NT 10.0; rv:140.0) Gecko/20100101 Firefox/140.0');
  });
  afterEach(() => vi.unstubAllGlobals());

  async function finishDrill() {
    await openApp('/#/drills/tiles');
    for (let card = 0; card < 10; card++) {
      const name = screen.getAllByRole('img')[0]!.getAttribute('aria-label')!;
      await userEvent.click(screen.getByRole('button', { name }));
      await userEvent.click(screen.getByRole('button', { name: ui.continue.en }));
    }
  }

  it('is explained before the browser asks', async () => {
    await finishDrill();
    await vi.waitFor(() => expect(notice()).toBeVisible());
    expect(notice()).toHaveTextContent(wording(ui.keepPurpose));
    expect(notice()).toHaveTextContent(wording(ui.keepDeclined));
    expect(persist).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: ui.keepIt.en }));
    expect(persist).toHaveBeenCalledOnce();
    expect(notice()).not.toBeInTheDocument();
  });

  it('is never asked for again after "Not now"', async () => {
    await finishDrill();
    await vi.waitFor(() => expect(notice()).toBeVisible());
    await userEvent.click(screen.getByRole('button', { name: ui.notNow.en }));
    expect(notice()).not.toBeInTheDocument();

    document.body.innerHTML = '';
    await finishDrill();
    expect(screen.getByText(wording(ui.drillResult))).toBeVisible();
    expect(notice()).not.toBeInTheDocument();
    expect(persist).not.toHaveBeenCalled();
  });

  it('needs no explanation in a browser that decides without asking the player', async () => {
    useBrowser('Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Chrome/140.0 Safari/537.36');
    await finishDrill();
    await vi.waitFor(() => expect(persist).toHaveBeenCalled());
    expect(notice()).not.toBeInTheDocument();
  });

  it('can still be given in the settings', async () => {
    await openApp('/#/settings');
    expect(await screen.findByText(wording(ui.isNotKept))).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: ui.keepIt.en }));
    expect(await screen.findByText(wording(ui.isKept))).toBeVisible();
  });
});

describe('the dictionary', () => {
  const heading = () => screen.getByRole('heading', { level: 1 });

  it.each([
    ['/#/dictionary/sequence', `${terms.sequence.en} (Shuntsu 順子)`],
    ['/?lang=de#/dictionary/sequence', `${terms.sequence.de} (Shuntsu 順子)`],
    ['/#/dictionary/furiten', `Furiten 振聴 (${terms.furiten.en})`],
    ['/?lang=de#/dictionary/furiten', `Furiten 振聴 (${terms.furiten.de})`],
    ['/#/dictionary/menzen-tsumo', `Menzen Tsumo 門前清自摸和 (${terms['menzen-tsumo'].en})`],
  ])('names things in plain words and mechanics in Japanese first: %s', async (url, name) => {
    await openApp(url);
    expect(heading()).toHaveTextContent(name);
  });

  it.each([
    ['/#/dictionary/chi', terms.calling.en, 'Pon'],
    ['/?lang=de#/dictionary/chi', terms.calling.de!, 'Pon'],
  ])('calls related entries by the name that comes first: %s', async (url, thing, mechanic) => {
    await openApp(url);
    expect(screen.getByRole('link', { name: thing })).toBeVisible();
    expect(screen.getByRole('link', { name: mechanic })).toBeVisible();
  });

  it.each(['calling', 'pon', 'chi', 'kan'])('warns about the dangers of %s', async (entry) => {
    await openApp(`/#/dictionary/${entry}`);
    const { risks } = entryFor(entry)!;
    expect(risks!.length).toBeGreaterThan(0);
    const warning = screen.getByRole('region', { name: wording(ui.risks) });
    for (const risk of risks!) expect(warning).toHaveTextContent(wording(risk));
  });

  it('treats reading without marks as an advanced skill that has its own drill', async () => {
    await openApp('/#/dictionary/reading-tiles');
    expect(screen.getByText(levelNames.advanced.en)).toBeVisible();
    expect(screen.getByRole('link', { name: readWithoutMarks.label.en })).toHaveAttribute(
      'href',
      '#/drills/reading',
    );
  });
});

describe('drills', () => {
  it('are marked as work in progress on the front page, in their list and in a round', async () => {
    await openApp('/#/');
    expect(screen.getByRole('link', { name: startingWith(ui.drills) })).toHaveTextContent(
      ui.workInProgress.en,
    );
    for (const page of ['/#/drills', '/#/drills/tiles']) {
      document.body.innerHTML = '';
      await openApp(page);
      expect(screen.getByRole('main')).toHaveTextContent(ui.workInProgress.en);
    }
  });
});

describe('credits', () => {
  const creditsLink = () => screen.queryByRole('link', { name: ui.credits.en });

  it('are linked on the front page only', async () => {
    await openApp('/#/');
    expect(creditsLink()).toBeVisible();

    document.body.innerHTML = '';
    await openApp('/#/drills');
    expect(screen.getByRole('heading', { level: 1 })).toBeVisible();
    expect(creditsLink()).not.toBeInTheDocument();
  });
});

describe('looking things up', () => {
  const press = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }));
  const lookUp = () => screen.queryByRole('dialog', { name: ui.lookUp.en });

  it('keeps the place in a lesson', async () => {
    await openApp('/#/learn/standard/sequences');
    await press(ui.continue.en);
    const progress = screen.getByRole('progressbar').getAttribute('value');
    await press(startingWith(ui.lookUp));
    await userEvent.click(within(lookUp()!).getByRole('link', { name: /^Tenpai/ }));
    expect(within(lookUp()!).getByRole('heading', { level: 1, name: /Tenpai/ })).toBeVisible();
    await press(ui.backToLesson.en);
    await vi.waitFor(() => expect(lookUp()).not.toBeInTheDocument());
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', progress);
    expect(progress).not.toBe('0');
  });

  it('keeps the question of a drill, also when the browser goes back', async () => {
    await openApp('/#/drills/tiles');
    const tile = () => screen.getAllByRole('img')[0]!.getAttribute('aria-label');
    const asked = tile();
    await press(startingWith(ui.lookUp));
    expect(lookUp()).toBeVisible();
    history.back();
    await vi.waitFor(() => expect(lookUp()).not.toBeInTheDocument());
    expect(tile()).toBe(asked);
    expect(location.hash).toBe('#/drills/tiles');
  });

  it('leaves the list of drills as usual, because nothing is lost there', async () => {
    await openApp('/#/drills');
    expect(screen.queryByRole('button', { name: startingWith(ui.lookUp) })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: ui.dictionary.en })).toBeVisible();
  });
});

describe('dictionary', () => {
  it('draws the dead wall where it explains it', async () => {
    await openApp('/#/dictionary/dead-wall');
    expect(screen.getByRole('group', { name: ui.deadWall.en })).toBeVisible();
    expect(screen.getByText(ui.replacementTiles.en)).toBeVisible();
  });
});
