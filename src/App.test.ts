import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

async function openApp(url = '/') {
  history.replaceState(null, '', url);
  vi.resetModules();
  const { adoptLanguageFromLink } = await import('./app/language.svelte');
  adoptLanguageFromLink();
  const { default: App } = await import('./App.svelte');
  const { render } = await import('@testing-library/svelte');
  render(App);
}

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
});

describe('language', () => {
  it('starts in English', async () => {
    await openApp();
    expect(screen.getByRole('link', { name: 'Settings' })).toBeVisible();
  });

  it('switches menus to German and remembers it', async () => {
    await openApp();
    await userEvent.click(screen.getByRole('radio', { name: 'DE' }));
    expect(screen.getByRole('link', { name: 'Einstellungen' })).toBeVisible();

    document.body.innerHTML = '';
    await openApp();
    expect(screen.getByRole('link', { name: 'Einstellungen' })).toBeVisible();
  });

  it('opens in German from a shared German link', async () => {
    await openApp('/?lang=de');
    expect(screen.getByRole('link', { name: 'Einstellungen' })).toBeVisible();
  });
});

describe('the purpose of the app', () => {
  it('is stated on the front page and on every other one', async () => {
    await openApp('/#/');
    const notice = screen.getByRole('region', { name: /tool for learning/ });
    expect(notice).toHaveTextContent(/not for professional play/);
    expect(notice).toHaveTextContent(/won’t get this help in other apps/);

    document.body.innerHTML = '';
    await openApp('/#/yaku');
    expect(screen.getByText('Learning tool')).toBeVisible();
  });
});

describe('corner marks', () => {
  it('can be switched off', async () => {
    await openApp('/#/settings');
    expect(screen.getAllByText('Wh').length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Corner marks on tiles' }));
    expect(screen.queryByText('Wh')).not.toBeInTheDocument();
  });
});

describe('saved data', () => {
  it('survives unreadable data and keeps a copy of it', async () => {
    localStorage.setItem('fourteen', '{broken');
    await openApp();
    expect(screen.getByRole('link', { name: 'Settings' })).toBeVisible();
    expect(localStorage.getItem('fourteen.broken')).toBe('{broken');
  });
});

it('opens from a damaged link', async () => {
  await openApp('/#/dictionary/100%');
  expect(screen.getByRole('link', { name: 'Settings' })).toBeVisible();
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
  const notice = () => screen.queryByRole('region', { name: 'Keep your progress?' });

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
      await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    }
  }

  it('is explained before the browser asks', async () => {
    await finishDrill();
    await vi.waitFor(() => expect(notice()).toBeVisible());
    expect(notice()).toHaveTextContent(/lessons, scores and settings.*may delete/);
    expect(notice()).toHaveTextContent(/If you say no, everything here still works/);
    expect(persist).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(persist).toHaveBeenCalledOnce();
    expect(notice()).not.toBeInTheDocument();
  });

  it('is never asked for again after "Not now"', async () => {
    await finishDrill();
    await vi.waitFor(() => expect(notice()).toBeVisible());
    await userEvent.click(screen.getByRole('button', { name: 'Not now' }));
    expect(notice()).not.toBeInTheDocument();

    document.body.innerHTML = '';
    await finishDrill();
    expect(screen.getByText(/right on the first try/)).toBeVisible();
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
    expect(await screen.findByText(/may delete your progress/)).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(await screen.findByText(/agreed to keep your progress/)).toBeVisible();
  });
});

describe('the dictionary', () => {
  const heading = () => screen.getByRole('heading', { level: 1 });

  it.each([
    ['/#/dictionary/sequence', 'Sequence (Shuntsu 順子)'],
    ['/?lang=de#/dictionary/sequence', 'Sequenz (Shuntsu 順子)'],
    ['/#/dictionary/furiten', 'Furiten 振聴 (Blocked From Ron)'],
    ['/?lang=de#/dictionary/furiten', 'Furiten 振聴 (Für Ron gesperrt)'],
    ['/#/dictionary/menzen-tsumo', 'Menzen Tsumo 門前清自摸和 (Closed Hand Tsumo)'],
  ])('names things in plain words and mechanics in Japanese first: %s', async (url, name) => {
    await openApp(url);
    expect(heading()).toHaveTextContent(name);
  });

  it.each([
    ['/#/dictionary/chi', 'Calling Tiles', 'Pon'],
    ['/?lang=de#/dictionary/chi', 'Steine rufen', 'Pon'],
  ])('calls related entries by the name that comes first: %s', async (url, thing, mechanic) => {
    await openApp(url);
    expect(screen.getByRole('link', { name: thing })).toBeVisible();
    expect(screen.getByRole('link', { name: mechanic })).toBeVisible();
  });

  it.each([
    ['calling', /Without a yaku you can’t win/],
    ['pon', /can’t win without a yaku/],
    ['chi', /can’t win without a yaku/],
    ['kan', /helps everyone/],
  ])('warns about the dangers of %s', async (entry, danger) => {
    await openApp(`/#/dictionary/${entry}`);
    expect(screen.getByRole('region', { name: /Watch out/ })).toHaveTextContent(danger);
  });

  it('treats reading without marks as an advanced skill that has its own drill', async () => {
    await openApp('/#/dictionary/reading-tiles');
    expect(screen.getByText('Advanced')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Practise reading' })).toHaveAttribute(
      'href',
      '#/drills/reading',
    );
  });
});

describe('credits', () => {
  const creditsLink = () => screen.queryByRole('link', { name: 'Credits' });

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
  const lookUp = () => screen.queryByRole('dialog', { name: 'Look up' });

  it('keeps the place in a lesson', async () => {
    await openApp('/#/learn/standard/sequences');
    await press('Continue');
    const progress = screen.getByRole('progressbar').getAttribute('value');
    await press(/^Look up/);
    await userEvent.click(within(lookUp()!).getByRole('link', { name: /^Tenpai/ }));
    expect(within(lookUp()!).getByRole('heading', { level: 1, name: /Tenpai/ })).toBeVisible();
    await press('Back to the lesson');
    await vi.waitFor(() => expect(lookUp()).not.toBeInTheDocument());
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', progress);
    expect(progress).not.toBe('0');
  });

  it('keeps the question of a drill, also when the browser goes back', async () => {
    await openApp('/#/drills/tiles');
    const tile = () => screen.getAllByRole('img')[0]!.getAttribute('aria-label');
    const asked = tile();
    await press(/^Look up/);
    expect(lookUp()).toBeVisible();
    history.back();
    await vi.waitFor(() => expect(lookUp()).not.toBeInTheDocument());
    expect(tile()).toBe(asked);
    expect(location.hash).toBe('#/drills/tiles');
  });

  it('leaves the list of drills as usual, because nothing is lost there', async () => {
    await openApp('/#/drills');
    expect(screen.queryByRole('button', { name: /^Look up/ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Dictionary' })).toBeVisible();
  });
});

describe('dictionary', () => {
  it('draws the dead wall where it explains it', async () => {
    await openApp('/#/dictionary/dead-wall');
    expect(screen.getByRole('group', { name: 'Dead wall' })).toBeVisible();
    expect(screen.getByText('Replacement tiles')).toBeVisible();
  });
});
