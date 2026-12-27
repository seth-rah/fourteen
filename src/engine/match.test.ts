import { describe, expect, it } from 'vitest';
import { seatWindOf } from './legal';
import { firstGameRules } from './rules';
import type { GameEvent, MatchState } from './state';
import { Table } from './table.testkit';
import { codeOf, formatTiles } from './tiles';
import { viewFor } from './view';

/** Thirteen unrelated tiles: nobody holding them can call, win or reach tenpai. */
const JUNK = '147m258p369s1234z';
const JUNK_3P = '19m258p1469s1237z';
const DRAGON_WAIT = '234m345p678s55z66z';
const DRAGON_WAIT_3P = '234p345s678s55z66z';

const yakuOf = (table: Table, win = 0): string[] => {
  const { outcome } = table.end;
  return outcome.type === 'win'
    ? outcome.wins[win]!.result.reading.yaku.map(({ name }) => name)
    : [];
};

const withState = (table: Table, changes: Partial<MatchState>): Table => {
  table.state = { ...table.state, ...changes };
  return table;
};

const withLiveTilesLeft = (table: Table, count: number): Table => {
  const { wall } = table.state;
  return withState(table, { wall: { ...wall, drawn: wall.tiles.length - 14 - count } });
};

const eventTypes = (table: Table): GameEvent['type'][] => table.events.map(({ type }) => type);

/** A four-player match that has reached East 4 through three draws without tenpai. */
function atLastEastHand(...script: ConstructorParameters<typeof Table>): Table {
  const table = new Table({ hands: [JUNK, JUNK, JUNK, JUNK] });
  for (let hand = 0; hand < 3; hand++) {
    table.discardDrawnUntilHandEnds().nextHand(hand < 2 ? table.state.script : script[0]);
  }
  return table;
}

describe('setup', () => {
  it('gives four players 25,000 points and three players 35,000', () => {
    expect(new Table({}).state.points).toEqual([25000, 25000, 25000, 25000]);
    expect(new Table({}, { players: 3 }).state.points).toEqual([35000, 35000, 35000]);
  });

  it('never shows other hands to a player', () => {
    const table = new Table({ hands: [JUNK, '999m999p999s1112z'] });
    const visible = JSON.stringify(viewFor(table.state, 0));
    const hidden = table.state.players[1]!.hand.map(({ id }) => `"id":${id},`);
    expect(hidden.filter((id) => visible.includes(id))).toEqual([]);
  });
});

describe('payments', () => {
  it('adds honba to the win and hands over the deposits', () => {
    const table = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '5z', dora: '8m' });
    withState(table, { honba: 2, deposits: 1 }).discard('5z').take(1, 'ron');
    expect(table.end.changes).toEqual([-1900, 2900, 0, 0]);
  });

  it('lets several players ron, with honba and deposits going to the first in turn order', () => {
    const hands = [JUNK, '234m345p678s5z666z', '234m345p678s5z777z', JUNK];
    const table = new Table({ hands, draws: '5z', dora: '8m' });
    withState(table, { honba: 1, deposits: 1 }).discard('5z').take(2, 'ron').take(1, 'ron');
    const { changes } = table.end;
    expect(changes[1]! - changes[2]!).toBe(1300);
    expect(changes[0]).toBe(-(changes[1]! + changes[2]! - 1000));
  });

  it('moves 3,000 points from players without tenpai when the wall runs out', () => {
    const table = new Table({ hands: [DRAGON_WAIT, JUNK, JUNK, JUNK] });
    table.discardDrawnUntilHandEnds();
    expect(table.end).toMatchObject({
      outcome: { type: 'exhaustive', tenpai: [0] },
      changes: [3000, -1000, -1000, -1000],
      dealerStays: true,
    });
  });

  it('moves 2,000 points with three players', () => {
    const table = new Table({ hands: [JUNK_3P, DRAGON_WAIT_3P, JUNK_3P] }, { players: 3 });
    table.discardDrawnUntilHandEnds();
    expect(table.end.changes).toEqual([-1000, 2000, -1000]);
  });

  it('makes both opponents pay a three-player tsumo without covering the missing seat', () => {
    const hands = [JUNK_3P, DRAGON_WAIT_3P, JUNK_3P];
    const table = new Table({ hands, draws: '7p7p7p7p5z', dora: '8p' }, { players: 3 });
    table.discardDrawn().skipTo(0).discardDrawn().skipTo(1).take(1, 'tsumo');
    const [dealer, winner, other] = table.end.changes;
    expect(yakuOf(table).sort()).toEqual(['haku', 'menzen-tsumo']);
    expect([dealer, other, winner]).toEqual([-1300, -700, 2000]);
  });
});

describe('calls', () => {
  it('lets a pon go before a chi', () => {
    const hands = [JUNK, '34p11m99p147s1234z', '55p19m19s123z6789m'];
    const table = new Table({ hands, draws: '5p' });
    table.discard('5p').take(1, 'chi').take(2, 'pon');
    expect(table.turn).toBe(2);
    expect(table.state.players[1]!.melds).toEqual([]);
  });

  it('lets a ron go before a pon', () => {
    const hands = [JUNK, '55p19m19s123z6789m', '234m34678p789s22m'];
    const table = new Table({ hands, draws: '5p' });
    table.discard('5p').take(1, 'pon').take(2, 'ron');
    expect(table.end.outcome).toMatchObject({ type: 'win', wins: [{ seat: 2 }] });
  });

  it('forbids Kuikae: swapping the called tile for its equal or its other end', () => {
    const table = new Table({ hands: [JUNK, '2345m147p258s123z', JUNK, JUNK], draws: '5m' });
    table.discard('5m').take(1, 'chi', '34m');
    expect(table.discardable(1)).not.toContain('2m');
    expect(table.discardable(1)).not.toContain('5m');
    expect(table.discardable(1)).toContain('1p');
  });

  it('offers no chi to three players', () => {
    const hands = [JUNK_3P, '34p1199m147s1237z', JUNK_3P];
    const table = new Table({ hands, draws: '5p' }, { players: 3 });
    table.discard('5p');
    expect(table.can(1, 'chi')).toBe(false);
  });
});

describe('riichi', () => {
  const tenpai = { hands: [DRAGON_WAIT, JUNK, JUNK, JUNK], draws: '9m' };

  it('needs 1,000 points', () => {
    const table = new Table(tenpai);
    expect(table.canRiichi(0)).toBe(true);
    withState(table, { points: [900, 25000, 25000, 25000] });
    expect(table.canRiichi(0)).toBe(false);
  });

  it('needs at least four tiles left to draw', () => {
    expect(withLiveTilesLeft(new Table(tenpai), 4).canRiichi(0)).toBe(true);
    expect(withLiveTilesLeft(new Table(tenpai), 3).canRiichi(0)).toBe(false);
  });

  it('needs a closed hand', () => {
    const hands = ['23345p678s55z66z9m', JUNK, JUNK, JUNK];
    const table = new Table({ hands, draws: '9m1z2z1p' });
    table.discard('9m').skipTo(3).discard('1p').take(0, 'chi').discard('9m');
    table.skipTo(0);
    expect(table.canRiichi(0)).toBe(false);
  });

  it('puts 1,000 points on the table unless the declaring tile is ronned', () => {
    const accepted = new Table(tenpai).riichi('9m').passAll();
    expect(accepted.state.points[0]).toBe(24000);
    expect(accepted.state.deposits).toBe(1);

    const ronned = new Table({ hands: ['234m345p678s77z66z', '234m345p678s555z9m'], draws: '9m' });
    ronned.riichi('9m').take(1, 'ron');
    expect(ronned.end.changes[0]).toBe(-ronned.end.changes[1]!);
  });

  it('allows a concealed kan afterwards only when the wait stays the same', () => {
    const sameWait = new Table({
      hands: ['999m234p567s88s67p', JUNK, JUNK, JUNK],
      draws: '2m1z2z3z9m',
    });
    sameWait.riichi('2m').skipTo(0);
    expect(sameWait.can(0, 'kan')).toBe(true);

    const otherWait = new Table({
      hands: ['8889m234p345s789p', JUNK, JUNK, JUNK],
      draws: '2m1z2z3z8m',
    });
    otherWait.riichi('2m').skipTo(0);
    expect(otherWait.can(0, 'kan')).toBe(false);
  });

  it('scores Ippatsu within one turn, and loses it to any call', () => {
    const hands = [DRAGON_WAIT, JUNK, JUNK, JUNK];
    const quick = new Table({ hands, draws: '9m1z2z3z5z' }).riichi('9m').skipTo(0);
    expect(yakuOf(quick.take(0, 'tsumo'))).toContain('ippatsu');

    const withPair = [DRAGON_WAIT, JUNK, '88m147p258s1234z9s', JUNK];
    const called = new Table({ hands: withPair, draws: '9m8m2z3z5z' }).riichi('9m').passAll();
    called.discard('8m').take(2, 'pon').discard('1z').skipTo(0);
    while (!called.can(0, 'tsumo')) called.discardDrawn().skipTo(0);
    expect(yakuOf(called.take(0, 'tsumo'))).not.toContain('ippatsu');
  });
});

describe('Furiten', () => {
  const hands = [JUNK, DRAGON_WAIT, JUNK, JUNK];

  it('blocks ron after discarding one of your own waits', () => {
    const table = new Table({ hands, draws: '9m6z5z' });
    table.discard('9m').passAll().discard('6z').passAll().discard('5z');
    expect(table.can(1, 'ron')).toBe(false);
  });

  it('blocks ron after passing on a win, until your next discard', () => {
    const table = new Table({ hands, draws: '9m9m5z6z1p9m5z' });
    table.discardDrawn().passAll().discardDrawn().passAll();
    table.discard('5z');
    expect(table.can(1, 'ron')).toBe(true);
    table.passAll().discard('6z');
    expect(table.can(1, 'ron')).toBe(false);
    table.skipTo(2).discard('5z');
    expect(table.can(1, 'ron')).toBe(true);
  });

  it('blocks ron for the rest of the hand after passing in riichi, but not tsumo', () => {
    const table = new Table({ hands, draws: '9m9m5z1p6p1p5z7p9p6z' });
    table.discardDrawn().passAll().riichi('9m').passAll();
    table.discard('5z').passAll().skipTo(2).discard('5z');
    expect(table.can(1, 'ron')).toBe(false);
    table.skipTo(1);
    expect(table.can(1, 'tsumo')).toBe(true);
  });
});

describe('the first game', () => {
  const rules = firstGameRules();

  it('offers nobody Pon, Chi or Kan for a discard', () => {
    const script = { hands: [JUNK, '244m258p369s1234z', '333m258p369s1234z'], draws: '3m' };
    const normal = new Table(script).discard('3m');
    expect([normal.can(1, 'chi'), normal.can(2, 'pon'), normal.can(2, 'kan')]).not.toContain(false);
    expect(new Table(script, { rules }).discard('3m').turn).toBe(1);
  });

  it('offers no Kan for four equal tiles in the hand', () => {
    const hands = ['147m258p369s1777z', JUNK, JUNK, JUNK];
    expect(new Table({ hands, draws: '7z' }).can(0, 'kan')).toBe(true);
    expect(new Table({ hands, draws: '7z' }, { rules }).can(0, 'kan')).toBe(false);
  });

  it('lets a player ron while Furiten', () => {
    const hands = [JUNK, DRAGON_WAIT, JUNK, JUNK];
    const table = new Table({ hands, draws: '9m6z5z' }, { rules });
    table.discard('9m').passAll().discard('6z').passAll().discard('5z');
    expect(viewFor(table.state, 1).furiten).toBe(true);
    expect(eventTypes(table)).not.toContain('missed-win');
    expect(table.take(1, 'ron').passAll().end.outcome).toMatchObject({ wins: [{ seat: 1 }] });
  });
});

describe('missed wins', () => {
  const missedBy = (table: Table) =>
    table.events
      .filter((event) => event.type === 'missed-win')
      .map(({ seat, tile, reason }) => ({ seat, tile: codeOf(tile), reason }));

  it('reports a win that Furiten blocks', () => {
    const table = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '9m6z5z' });
    table.discard('9m').passAll().discard('6z').passAll().discard('5z');
    expect(missedBy(table)).toEqual([{ seat: 1, tile: '5z', reason: 'furiten' }]);
  });

  it('reports a complete hand that has no yaku', () => {
    const table = new Table({ hands: [JUNK, '123p345p678m46s99m', JUNK, JUNK], draws: '5s' });
    table.discard('5s');
    expect(missedBy(table)).toEqual([{ seat: 1, tile: '5s', reason: 'no-yaku' }]);
  });

  it('reports nothing when the player may win', () => {
    const table = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '5z' });
    table.discard('5z');
    expect(table.can(1, 'ron')).toBe(true);
    expect(missedBy(table)).toEqual([]);
  });
});

describe('kan', () => {
  const shownDora = (table: Table) => viewFor(table.state, 0).doraIndicators.length;

  it('reveals a new dora at once for a concealed kan', () => {
    const table = new Table({ hands: ['999m147p258s1234z', JUNK, JUNK, JUNK], draws: '9m' });
    table.take(0, 'kan');
    expect(shownDora(table)).toBe(2);
  });

  it('reveals a new dora only after the discard for a called kan', () => {
    const table = new Table({ hands: [JUNK, JUNK, '999m147p258s1234z', JUNK], draws: '9m' });
    table.discard('9m').take(2, 'kan');
    expect(shownDora(table)).toBe(1);
    table.discardDrawn();
    expect(shownDora(table)).toBe(2);
  });

  it('can be robbed when a tile is added to a pon', () => {
    const hands = ['55m147p258s12377z', '46m234345p678s99s', JUNK, JUNK];
    const table = new Table({ hands, draws: '9p9p9p5m1z1p1p5m' });
    table.skipTo(3).discard('5m').take(0, 'pon').discard('7z').skipTo(0);
    table.take(0, 'kan').take(1, 'ron');
    expect(yakuOf(table)).toEqual(['chankan']);
  });

  it('scores Rinshan Kaihou on the replacement tile', () => {
    const hands = ['999m234p345s678s5z', JUNK, JUNK, JUNK];
    const table = new Table({ hands, draws: '9m', rinshan: '5z' });
    table.take(0, 'kan').take(0, 'tsumo');
    expect(yakuOf(table).sort()).toEqual(['menzen-tsumo', 'rinshan-kaihou']);
  });
});

describe('last tile', () => {
  it('scores Haitei on the last draw and Houtei on the last discard', () => {
    const draw = new Table({ hands: [DRAGON_WAIT, JUNK, JUNK, JUNK], draws: '9m1z2z3z5z' });
    draw.discard('9m').skipTo(0);
    expect(yakuOf(withLiveTilesLeft(draw, 0).take(0, 'tsumo'))).toContain('haitei');

    const discard = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '5z' });
    withLiveTilesLeft(discard, 0).discard('5z').take(1, 'ron');
    expect(yakuOf(discard)).toContain('houtei');
  });

  it('pays Nagashi Mangan for discarding only terminals and honors', () => {
    const terminals = [...'99991111'].map((rank, index) => `${rank}${index < 4 ? 'm' : 'p'}`);
    terminals.push('9p', '9p', '9p', '9p', '1s', '1s', '1s', '1s', '5z', '5z', '5z', '5z');
    const simples = ['m', 'p', 's'].flatMap((suit) =>
      ['2', '3', '4', '5', '6', '7', '8']
        .filter((rank) => !JUNK.match(new RegExp(`(\\d+)${suit}`))![1]!.includes(rank))
        .flatMap((rank) => new Array<string>(4).fill(rank + suit)),
    );
    const draws = Array.from({ length: 70 }, (_, turn) =>
      turn % 4 === 0 ? terminals.pop() : simples.pop(),
    ).join('');
    const table = new Table({ hands: [JUNK, JUNK, JUNK, JUNK], draws });
    table.discardDrawnUntilHandEnds();
    expect(table.end.outcome).toEqual({ type: 'nagashi', seats: [0] });
    expect(table.end.changes).toEqual([12000, -4000, -4000, -4000]);
  });
});

describe('abortive draws', () => {
  it('lets a player with nine different terminals and honors end the hand on turn one', () => {
    const table = new Table({ hands: ['19m19p19s123z2345m', JUNK, JUNK, JUNK], draws: '6m' });
    table.take(0, 'kyuushu');
    expect(table.end.outcome).toEqual({ type: 'abort', reason: 'kyuushu-kyuuhai' });
    expect(table.nextHand().state).toMatchObject({ dealer: 0, honba: 1 });
  });

  it('ends the hand when all four players open with the same wind', () => {
    const table = new Table({ hands: [JUNK, JUNK, JUNK, JUNK] });
    table.discard('1z').discard('1z').discard('1z').discard('1z');
    expect(table.end.outcome).toEqual({ type: 'abort', reason: 'four-winds' });
  });

  it('ends the hand on the fourth riichi', () => {
    const hands = ['123m456p789s1122z', '123m456p789s3344z', '123m456p789s5566z'];
    const table = new Table({ hands: [...hands, '234m567p234s77z88p'], draws: '9m9m9m9m' });
    for (let seat = 0; seat < 4; seat++) table.riichi('9m').passAll();
    expect(table.end.outcome).toEqual({ type: 'abort', reason: 'four-riichi' });
  });

  it('ends the hand when different players declare four kans', () => {
    const hands = ['999m999p147s1234z', '888m888s147p1234z', JUNK, JUNK];
    const table = new Table({ hands, draws: '9m8m', rinshan: '9p5m8s5m' });
    table.take(0, 'kan').take(0, 'kan').discardDrawn().passAll();
    table.take(1, 'kan').take(1, 'kan').discardDrawn().passAll();
    expect(table.end.outcome).toEqual({ type: 'abort', reason: 'four-kans' });
  });
});

describe('match flow', () => {
  it('keeps the dealer after a dealer win and adds a honba', () => {
    const table = new Table({ hands: [DRAGON_WAIT, JUNK, JUNK, JUNK], draws: '5z' });
    table.take(0, 'tsumo').nextHand({});
    expect(table.state).toMatchObject({ dealer: 0, honba: 1 });
  });

  it('moves the dealer after a non-dealer win and clears the honba', () => {
    const table = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '5z' });
    withState(table, { honba: 3 }).discard('5z').take(1, 'ron').nextHand({});
    expect(table.state).toMatchObject({ dealer: 1, honba: 0 });
    expect(seatWindOf(table.state, 1)).toBe(0);
  });

  it('ends when somebody drops below zero', () => {
    const table = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '5z' });
    withState(table, { points: [1000, 33000, 33000, 33000] })
      .discard('5z')
      .take(1, 'ron');
    expect(table.state.phase.type).toBe('matchEnd');
  });

  it('ends after the last hand when the dealer leads with the target reached', () => {
    const hands = [JUNK, JUNK, JUNK, '222333m666777p6z'];
    const table = atLastEastHand({ hands, draws: '6z' });
    table.take(3, 'tsumo');
    expect(table.state.phase).toMatchObject({ type: 'matchEnd' });
    expect(eventTypes(table).at(-1)).toBe('match-end');
  });

  it('continues into the next wind until someone reaches the target', () => {
    const table = atLastEastHand({ hands: [JUNK, JUNK, JUNK, JUNK] });
    table.discardDrawnUntilHandEnds().nextHand({
      hands: ['222333m666777p6z', JUNK, JUNK, JUNK],
      draws: '6z',
    });
    expect(table.state).toMatchObject({ roundWind: 1, dealer: 0 });
    table.take(0, 'tsumo');
    expect(table.state.phase.type).toBe('matchEnd');
  });

  it('adds the placement bonus to the final result', () => {
    const table = new Table({ hands: [JUNK, DRAGON_WAIT, JUNK, JUNK], draws: '5z', dora: '8m' });
    withState(table, { points: [1000, 45000, 30000, 24000] })
      .discard('5z')
      .take(1, 'ron');
    const { phase } = table.state;
    expect(phase.type === 'matchEnd' && phase.standings.map(({ score }) => score)).toEqual([
      36.3, 10, -6, -40.3,
    ]);
  });
});

describe('Kita', () => {
  const draws = '4z';

  it('sets North aside as a dora, draws a replacement and keeps the hand closed', () => {
    const hands = [DRAGON_WAIT_3P, JUNK_3P, JUNK_3P];
    const table = new Table({ hands, draws, rinshan: '5z', dora: '8p' }, { players: 3 });
    table.take(0, 'kita').take(0, 'tsumo');
    expect(yakuOf(table).sort()).toEqual(['haku', 'menzen-tsumo', 'rinshan-kaihou']);
    const { outcome } = table.end;
    expect(outcome.type === 'win' && outcome.wins[0]!.result.dora.kita).toBe(1);
  });

  it('can be ronned', () => {
    const hands = [JUNK_3P, '234p345s678s666z4z', JUNK_3P];
    const table = new Table({ hands, draws }, { players: 3 });
    table.take(0, 'kita').take(1, 'ron');
    expect(yakuOf(table)).toEqual(['hatsu']);
  });

  it('breaks Ippatsu', () => {
    const hands = [JUNK_3P, DRAGON_WAIT_3P, JUNK_3P];
    const table = new Table({ hands, draws: '7p7p4z7p5z' }, { players: 3 });
    table.discardDrawn().passAll().riichi('7p').passAll();
    table.take(2, 'kita').passAll().discardDrawn().skipTo(1).take(1, 'tsumo');
    expect(yakuOf(table)).not.toContain('ippatsu');
  });

  it('is not available with four players', () => {
    expect(new Table({ hands: [JUNK, JUNK, JUNK, JUNK] }).can(0, 'kita')).toBe(false);
  });
});

it('reads back the tiles of a scripted deal', () => {
  const table = new Table({ hands: ['0m123p'], draws: '7z', dora: '3z' });
  const hand = formatTiles(table.state.players[0]!.hand.map(codeOf));
  expect(hand).toMatch(/0.*m.*1.*2.*3.*p.*7.*z/);
  expect(viewFor(table.state, 0).doraIndicators).toEqual(['3z']);
});
