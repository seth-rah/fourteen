import Riichi from 'riichi';
import { describe, expect, it } from 'vitest';
import { randomWin } from './randomWins.testkit';
import { createRng } from './rng';
import { scoreWin, type WinInput } from './score';
import { doraFor, formatTiles, type PlayerCount, type TileCode } from './tiles';

const YAKU_NAMES: Record<string, string> = {
  立直: 'riichi',
  ダブル立直: 'double-riichi',
  一発: 'ippatsu',
  門前清自摸和: 'menzen-tsumo',
  平和: 'pinfu',
  断么九: 'tanyao',
  一盃口: 'iipeiko',
  二盃口: 'ryanpeikou',
  海底摸月: 'haitei',
  河底撈魚: 'houtei',
  七対子: 'chiitoitsu',
  三色同順: 'sanshoku',
  三色同刻: 'sanshoku-doukou',
  一気通貫: 'ittsuu',
  混全帯么九: 'chanta',
  純全帯么九: 'junchan',
  対々和: 'toitoi',
  三暗刻: 'sanankou',
  三槓子: 'sankantsu',
  混老頭: 'honroutou',
  小三元: 'shousangen',
  混一色: 'honitsu',
  清一色: 'chinitsu',
  役牌白: 'haku',
  役牌発: 'hatsu',
  役牌中: 'chun',
  場風東: 'round-wind',
  場風南: 'round-wind',
  自風東: 'seat-wind',
  自風南: 'seat-wind',
  自風西: 'seat-wind',
  自風北: 'seat-wind',
};

const DORA_NAMES = ['ドラ', '裏ドラ', '赤ドラ', '抜きドラ'];

const toMeldNotation = ({ kind, tiles }: WinInput['melds'][number]): string =>
  formatTiles(kind === 'ankan' ? [...tiles].sort().slice(0, 2) : tiles);

const doraTiles = (indicators: TileCode[] = [], players: PlayerCount): string =>
  indicators.map((indicator) => doraFor(indicator, players)).join('');

function toNotation(input: WinInput): string {
  const { players, winTile, by } = input;
  const flags = [
    input.riichi === 'riichi' && 'r',
    input.riichi === 'double' && 'w',
    input.ippatsu && 'i',
    input.lastTile && 'h',
  ].filter(Boolean);
  return [
    formatTiles(input.concealed) + (by === 'tsumo' ? winTile : `+${winTile}`),
    input.melds.map(toMeldNotation).join(''),
    `d${doraTiles(input.doraIndicators, players)}`,
    input.riichi && `u${doraTiles(input.uraIndicators, players)}`,
    input.kita ? `n${input.kita}` : '',
    `${flags.join('')}${input.roundWind + 1}${input.seatWind + 1}`,
  ]
    .filter(Boolean)
    .join('+');
}

function scoreWithSecondScorer(input: WinInput) {
  const scorer = new Riichi(toNotation(input), {
    doubleWindFu: true,
    sanma: input.players === 3,
  });
  const result = scorer.calc();
  if (!result.isAgari || result.ten === 0) return null;
  const names = Object.keys(result.yaku).filter((name) => !DORA_NAMES.includes(name));
  return {
    yaku: result.yakuman > 0 ? ['yakuman'] : names.map((name) => YAKU_NAMES[name] ?? name).sort(),
    yakuman: result.yakuman,
    han: result.yakuman > 0 ? 0 : result.han,
    fu: result.yakuman > 0 ? 0 : result.fu,
    total: result.ten,
  };
}

function scoreWithOurs(input: WinInput) {
  const result = scoreWin(input);
  if (!result) return null;
  const isYakuman = result.yakuman > 0;
  return {
    yaku: isYakuman ? ['yakuman'] : result.reading.yaku.map(({ name }) => name as string).sort(),
    yakuman: result.yakuman,
    han: isYakuman ? 0 : result.han,
    fu: isYakuman ? 0 : result.fu,
    total: result.payment.total,
  };
}

type Scored = NonNullable<ReturnType<typeof scoreWithOurs>>;

/** Some hands have two different readings worth exactly the same; either one is correct. */
const isEqualReading = (ours: Scored, theirs: Scored): boolean =>
  ours.total === theirs.total && ours.han === theirs.han && ours.fu !== theirs.fu;

/**
 * The second scorer settles on the first wait that fits. When the winning tile also completes an
 * edge, closed or pair wait, the High Score Rule grants the extra fu that it misses.
 */
const hasBetterWait = (ours: Scored, theirs: Scored): boolean =>
  ours.fu === theirs.fu + 10 && ours.han === theirs.han && ours.yaku.join() === theirs.yaku.join();

const MAX_EXPLAINED_DIFFERENCES = 0.02;

function expectAgreement(players: PlayerCount, hands: number, seed: number) {
  const rng = createRng(seed);
  const yakuSeen = new Set<string>();
  let compared = 0;
  let explained = 0;
  while (compared < hands) {
    const input = randomWin(rng, players);
    if (!input) continue;
    const ours = scoreWithOurs(input);
    const theirs = scoreWithSecondScorer(input);
    const isExplained =
      ours && theirs && (isEqualReading(ours, theirs) || hasBetterWait(ours, theirs));
    if (isExplained) explained++;
    else expect(ours, toNotation(input)).toEqual(theirs);
    if (!ours) continue;
    ours.yaku.forEach((name) => yakuSeen.add(name));
    compared++;
  }
  expect(explained / hands).toBeLessThan(MAX_EXPLAINED_DIFFERENCES);
  return yakuSeen;
}

describe('scoring agrees with an independent scorer', () => {
  it('on 5,000 four-player wins covering every ordinary yaku', { timeout: 120_000 }, () => {
    const yakuSeen = expectAgreement(4, 5000, 14);
    expect([...new Set(Object.values(YAKU_NAMES)), 'yakuman'].sort()).toEqual([...yakuSeen].sort());
  });

  it('on 2,000 three-player wins with Kita', { timeout: 120_000 }, () => {
    expectAgreement(3, 2000, 41);
  });
});
