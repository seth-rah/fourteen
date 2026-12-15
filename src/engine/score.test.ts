import { describe, expect, it } from 'vitest';
import { scoreWin, type WinInput, type WinResult } from './score';
import { parseTiles } from './tiles';

const win = (concealed: string, winTile: string, extra: Partial<WinInput> = {}): WinInput => ({
  concealed: parseTiles(concealed),
  melds: [],
  winTile: parseTiles(winTile)[0]!,
  by: 'ron',
  players: 4,
  seatWind: 1,
  roundWind: 0,
  doraIndicators: [],
  ...extra,
});

const scored = (input: WinInput): WinResult => {
  const result = scoreWin(input);
  if (!result) throw new Error('This hand has no yaku');
  return result;
};

describe('winning', () => {
  it('needs a yaku: dora alone is not enough', () => {
    const melds: WinInput['melds'] = [{ kind: 'chi', tiles: parseTiles('789s'), calledIndex: 0 }];
    const input = win('123m456p55s67p', '8p', { melds, doraIndicators: ['4s'] });
    expect(scoreWin(input)).toBeNull();
  });

  it('accepts Tanyao with an open hand', () => {
    const melds: WinInput['melds'] = [{ kind: 'pon', tiles: parseTiles('666s'), calledIndex: 0 }];
    expect(scored(win('234m456p5567p', '8p', { melds })).han).toBe(1);
  });

  it('counts the most valuable reading', () => {
    const { reading } = scored(win('2233445566778m', '8m'));
    expect(reading.yaku.map(({ name }) => name)).toContain('ryanpeikou');
  });
});

describe('limits', () => {
  it('does not round 4 han 30 fu up to a Mangan', () => {
    const result = scored(win('234m345p678s5p22s6p', '7p', { riichi: 'riichi' }));
    const twoMoreHan = scored(
      win('234m345p678s5p22s6p', '7p', { riichi: 'riichi', ippatsu: true }),
    );
    expect(result).toMatchObject({ han: 3, fu: 30, payment: { total: 3900 } });
    expect(twoMoreHan).toMatchObject({ han: 4, fu: 30, limit: null, payment: { total: 7700 } });
  });

  it('counts 13 han as a Yakuman', () => {
    const result = scored(
      win('22334466778m55m', '8m', { riichi: 'riichi', doraIndicators: ['1m', '3m'] }),
    );
    expect(result.han).toBeGreaterThanOrEqual(13);
    expect(result).toMatchObject({ limit: 'kazoe-yakuman', payment: { total: 32000 } });
  });

  it.each([
    ['Daisuushii', '111222333z444z5m', '5m'],
    ['Suuankou Tanki', '222m555p777s333p9s', '9s'],
    ['13-wait Kokushi Musou', '19m19p19s1234567z', '1m'],
    ['Junsei Chuuren Poutou', '1112345678999p', '5p'],
  ])('pays %s as a Double Yakuman', (_name, concealed, winTile) => {
    const input = win(concealed, winTile, { by: 'tsumo' });
    expect(scored(input).yakuman % 2).toBe(0);
    expect(scored(input).payment.total).toBeGreaterThanOrEqual(64000);
  });

  it('adds different Yakuman together', () => {
    expect(scored(win('555666777z111z2z', '2z')).payment.total).toBe(128000);
  });
});

describe('dora', () => {
  it('turns a 1 Man indicator into 9 Man with three players', () => {
    const input = win('999m234p345s678s5z', '5z', { by: 'tsumo', doraIndicators: ['1m'] });
    expect(scored(input).dora.indicator).toBe(0);
    expect(scored({ ...input, players: 3 }).dora.indicator).toBe(3);
  });

  it('never counts North as Yakuhai with three players', () => {
    const input = win('444z234p345s678s5z', '5z', { players: 3, seatWind: 2, by: 'ron' });
    expect(scoreWin(input)).toBeNull();
  });

  it('counts hidden dora only after riichi', () => {
    const input = win('234m345p678s2256p', '7p', { uraIndicators: ['1p'] });
    expect(scored(input).dora.ura).toBe(0);
    expect(scored({ ...input, riichi: 'riichi' }).dora.ura).toBe(2);
  });
});
