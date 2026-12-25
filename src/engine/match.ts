import { advance } from './handEnd';
import {
  claimActions,
  completesShape,
  isKan,
  kanCount,
  kuikaeTypes,
  missedWinReason,
  turnActions,
  waitsOf,
  winOn,
  type Claim,
  type WinningTile,
} from './legal';
import { basicPoints, paymentFor, settle } from './points';
import { deriveSeed } from './rng';
import { MAX_KANS, RIICHI_COST, type Rules } from './rules';
import type {
  AbortReason,
  Action,
  GameEvent,
  HandEnd,
  HandOutcome,
  MatchState,
  Meld,
  PlayerState,
  Seat,
  Step,
  Win,
} from './state';
import { compareTiles, isTerminalOrHonor, isWind, NORTH, type Tile } from './tiles';
import {
  buildWall,
  doraIndicators,
  drawLive,
  drawRinshan,
  liveTilesLeft,
  startingHand,
  type WallScript,
} from './wall';

const MANGAN_HAN = 5;

type HandStart = Pick<
  MatchState,
  | 'rules'
  | 'seed'
  | 'script'
  | 'handIndex'
  | 'roundWind'
  | 'dealer'
  | 'honba'
  | 'deposits'
  | 'points'
>;

const newPlayer = (hand: Tile[]): PlayerState => ({
  hand: hand.sort(compareTiles),
  drawnId: null,
  melds: [],
  river: [],
  kita: [],
  riichi: null,
  temporaryFuriten: false,
  riichiFuriten: false,
});

function dealHand(start: HandStart): Step {
  const { rules, seed, handIndex, script, dealer } = start;
  const wall = buildWall(rules.players, deriveSeed(seed, handIndex), script);
  const state: MatchState = {
    ...start,
    wall,
    players: start.points.map((_, seat) => newPlayer(startingHand(wall, seat))),
    interrupted: false,
    pendingDora: 0,
    drewReplacement: false,
    kuikae: null,
    phase: { type: 'turn', seat: dealer },
  };
  const events: GameEvent[] = [{ type: 'deal' }];
  draw(state, dealer, events);
  return { state, events };
}

/** Starts a match. A script fixes chosen tiles of every deal, which lessons use. */
export const startMatch = (rules: Rules, seed: number, script?: WallScript): Step =>
  dealHand({
    rules,
    seed,
    script,
    handIndex: 0,
    roundWind: 0,
    dealer: 0,
    honba: 0,
    deposits: 0,
    points: new Array<number>(rules.players).fill(rules.startPoints),
  });

export const createMatch = (rules: Rules, seed: number, script?: WallScript): MatchState =>
  startMatch(rules, seed, script).state;

export function startNextHand(state: MatchState): Step {
  if (state.phase.type !== 'handEnd') throw new Error('The current hand is still being played');
  const { rules, seed, script, handIndex, deposits, points } = state;
  const { next } = advance(state, state.phase.end);
  return dealHand({ rules, seed, script, deposits, points, handIndex: handIndex + 1, ...next });
}

export function legalActions(state: MatchState, seat: Seat): Action[] {
  const { phase } = state;
  if (phase.type === 'turn') return phase.seat === seat ? turnActions(state, seat) : [];
  if (phase.type === 'claims') return phase.answers[seat] ? [] : (phase.options[seat] ?? []);
  return [];
}

function actionKey(action: Action): string {
  switch (action.type) {
    case 'discard':
      return `discard ${action.tileId} ${action.riichi ?? false}`;
    case 'chi':
    case 'pon':
      return `${action.type} ${[...action.tileIds].sort((a, b) => a - b)}`;
    case 'kan':
      return `${action.kind} ${[...action.tileIds].sort((a, b) => a - b)}`;
    default:
      return action.type;
  }
}

/** Seats that still have to act, in turn order. */
export function seatsToAct({ phase }: MatchState): Seat[] {
  if (phase.type === 'turn') return [phase.seat];
  if (phase.type !== 'claims') return [];
  const { options, answers } = phase;
  return Object.keys(options)
    .map(Number)
    .filter((seat) => options[seat]!.length > 0 && !answers[seat]);
}

export function applyAction(previous: MatchState, seat: Seat, action: Action): Step {
  const key = actionKey(action);
  if (!legalActions(previous, seat).some((legal) => actionKey(legal) === key)) {
    throw new Error(`Illegal action for seat ${seat}: ${key}`);
  }
  const state = structuredClone(previous);
  const events: GameEvent[] = [];
  if (state.phase.type === 'claims') answerClaim(state, seat, action, events);
  else takeTurn(state, seat, action, events);
  return { state, events };
}

function takeTurn(state: MatchState, seat: Seat, action: Action, events: GameEvent[]): void {
  switch (action.type) {
    case 'discard':
      return discard(state, seat, action.tileId, action.riichi === true, events);
    case 'kan':
      return action.kind === 'shouminkan'
        ? addToPon(state, seat, action.tileIds[0]!, events)
        : concealedKan(state, seat, action.tileIds, events);
    case 'kita':
      return setNorthAside(state, seat, events);
    case 'tsumo': {
      const { hand, drawnId } = state.players[seat]!;
      const tile = hand.find(({ id }) => id === drawnId)!;
      const result = winOn(state, seat, { tile, by: 'tsumo' })!;
      return endWithWins(state, [{ seat, result }], events);
    }
    case 'kyuushu':
      return abort(state, 'kyuushu-kyuuhai', events);
    default:
      throw new Error(`${action.type} is not a turn action`);
  }
}

function draw(state: MatchState, seat: Seat, events: GameEvent[], replacement = false): void {
  const player = state.players[seat]!;
  const tile = replacement ? drawRinshan(state.wall) : drawLive(state.wall);
  player.hand = [...player.hand, tile].sort(compareTiles);
  player.drawnId = tile.id;
  state.drewReplacement = replacement;
  state.kuikae = null;
  state.phase = { type: 'turn', seat };
  events.push({ type: 'draw', seat, tile, replacement });
  reportMissedWin(state, seat, { tile, by: 'tsumo' }, events);
}

function reportMissedWin(
  state: MatchState,
  seat: Seat,
  winning: WinningTile,
  events: GameEvent[],
): void {
  const reason = missedWinReason(state, seat, winning);
  if (reason) events.push({ type: 'missed-win', seat, tile: winning.tile, reason });
}

function removeFromHand(player: PlayerState, ids: number[]): Tile[] {
  const removed = player.hand.filter(({ id }) => ids.includes(id));
  player.hand = player.hand.filter(({ id }) => !ids.includes(id));
  return removed;
}

function revealDora(state: MatchState, events: GameEvent[]): void {
  state.wall.doraRevealed++;
  events.push({ type: 'dora-revealed', tile: doraIndicators(state.wall).at(-1)! });
}

function revealPendingDora(state: MatchState, events: GameEvent[]): void {
  for (; state.pendingDora > 0; state.pendingDora--) revealDora(state, events);
}

function interrupt(state: MatchState): void {
  state.interrupted = true;
  for (const { riichi } of state.players) if (riichi) riichi.ippatsu = false;
}

function discard(
  state: MatchState,
  seat: Seat,
  tileId: number,
  declaresRiichi: boolean,
  events: GameEvent[],
): void {
  const player = state.players[seat]!;
  if (declaresRiichi) {
    const double = !state.interrupted && player.river.length === 0;
    player.riichi = { double, ippatsu: true, accepted: false };
  } else if (player.riichi) {
    player.riichi.ippatsu = false;
  }

  const tile = removeFromHand(player, [tileId])[0]!;
  const tsumogiri = tileId === player.drawnId;
  const order = state.players.reduce((sum, { river }) => sum + river.length, 0);
  player.river.push({ tile, tsumogiri, riichi: declaresRiichi, called: false, order });
  player.drawnId = null;
  player.temporaryFuriten = false;
  state.kuikae = null;
  state.drewReplacement = false;
  events.push({ type: 'discard', seat, tile, riichi: declaresRiichi });
  revealPendingDora(state, events);

  offerClaim(state, { tile, from: seat, source: 'discard' }, events);
}

const otherSeatsInTurnOrder = (state: MatchState, from: Seat): Seat[] => {
  const { players } = state.rules;
  return Array.from({ length: players - 1 }, (_, step) => (from + step + 1) % players);
};

function offerClaim(state: MatchState, claim: Claim, events: GameEvent[]): void {
  const { tile, from, source } = claim;
  const ronOnly = source !== 'discard' || abortAfterDiscard(state, from) !== null;
  const others = otherSeatsInTurnOrder(state, from);
  const options: Record<Seat, Action[]> = {};
  for (const seat of others) {
    const actions = claimActions(state, seat, claim, ronOnly);
    if (actions.length > 0) options[seat] = actions;
  }
  const completes = others.filter((seat) => completesShape(state, seat, tile));
  completes.forEach((seat) => reportMissedWin(state, seat, { tile, by: 'ron', source }, events));
  state.phase = { type: 'claims', tile, from, source, options, answers: {}, completes };
  if (Object.keys(options).length === 0) resolveClaims(state, events);
}

function answerClaim(state: MatchState, seat: Seat, action: Action, events: GameEvent[]): void {
  if (state.phase.type !== 'claims') return;
  const { options, answers } = state.phase;
  answers[seat] = action;
  const everyoneAnswered = Object.keys(options).every((asked) => answers[Number(asked)]);
  if (everyoneAnswered) resolveClaims(state, events);
}

function resolveClaims(state: MatchState, events: GameEvent[]): void {
  if (state.phase.type !== 'claims') return;
  const { tile, from, source, answers, completes } = state.phase;
  const others = otherSeatsInTurnOrder(state, from);
  const firstAnswering = (...types: Action['type'][]) =>
    others.find((seat) => answers[seat] && types.includes(answers[seat].type));

  const winners = others.filter((seat) => answers[seat]?.type === 'ron');
  if (winners.length > 0) {
    const wins = winners.map((seat) => {
      const result = winOn(state, seat, { tile, by: 'ron', source })!;
      return { seat, from, result };
    });
    return endWithWins(state, wins, events);
  }

  completes.forEach((seat) => markPassedWin(state.players[seat]!));
  acceptRiichi(state, from, events);

  if (source !== 'discard') {
    interrupt(state);
    if (source === 'shouminkan') state.pendingDora++;
    return draw(state, from, events, true);
  }

  const abortReason = abortAfterDiscard(state, from);
  if (abortReason) return abort(state, abortReason, events);

  const caller = firstAnswering('pon', 'kan') ?? firstAnswering('chi');
  if (caller !== undefined) return call(state, caller, answers[caller]!, { tile, from }, events);

  if (liveTilesLeft(state.wall) === 0) return endExhausted(state, events);
  draw(state, (from + 1) % state.rules.players, events);
}

function markPassedWin(player: PlayerState): void {
  if (player.riichi) player.riichiFuriten = true;
  else player.temporaryFuriten = true;
}

function acceptRiichi(state: MatchState, seat: Seat, events: GameEvent[]): void {
  const { riichi } = state.players[seat]!;
  if (!riichi || riichi.accepted) return;
  riichi.accepted = true;
  state.points[seat]! -= RIICHI_COST;
  state.deposits++;
  events.push({ type: 'riichi-accepted', seat });
}

function call(
  state: MatchState,
  seat: Seat,
  action: Action,
  { tile, from }: { tile: Tile; from: Seat },
  events: GameEvent[],
): void {
  if (action.type !== 'chi' && action.type !== 'pon' && action.type !== 'kan') return;
  const player = state.players[seat]!;
  const own = removeFromHand(player, action.tileIds);
  const meld: Meld = {
    kind: action.type === 'kan' ? 'daiminkan' : action.type,
    tiles: [...own, tile].sort(compareTiles),
    calledTileId: tile.id,
    from,
  };
  player.melds.push(meld);
  state.players[from]!.river.at(-1)!.called = true;
  interrupt(state);
  events.push({ type: 'call', seat, meld });

  if (action.type === 'kan') {
    state.pendingDora++;
    return draw(state, seat, events, true);
  }
  state.kuikae = kuikaeTypes(tile, own);
  state.phase = { type: 'turn', seat };
}

function concealedKan(state: MatchState, seat: Seat, tileIds: number[], events: GameEvent[]): void {
  const player = state.players[seat]!;
  const meld: Meld = { kind: 'ankan', tiles: removeFromHand(player, tileIds) };
  player.melds.push(meld);
  interrupt(state);
  events.push({ type: 'call', seat, meld });
  revealPendingDora(state, events);
  revealDora(state, events);
  draw(state, seat, events, true);
}

function addToPon(state: MatchState, seat: Seat, tileId: number, events: GameEvent[]): void {
  const player = state.players[seat]!;
  const tile = removeFromHand(player, [tileId])[0]!;
  const meld = player.melds.find(
    ({ kind, tiles }) => kind === 'pon' && tiles[0]!.type === tile.type,
  )!;
  meld.kind = 'shouminkan';
  meld.tiles.push(tile);
  player.drawnId = null;
  events.push({ type: 'call', seat, meld });
  revealPendingDora(state, events);
  offerClaim(state, { tile, from: seat, source: 'shouminkan' }, events);
}

function setNorthAside(state: MatchState, seat: Seat, events: GameEvent[]): void {
  const player = state.players[seat]!;
  const norths = player.hand.filter(({ type }) => type === NORTH);
  const north = norths.find(({ id }) => id === player.drawnId) ?? norths[0]!;
  player.kita.push(...removeFromHand(player, [north.id]));
  player.drawnId = null;
  events.push({ type: 'kita', seat });
  offerClaim(state, { tile: north, from: seat, source: 'kita' }, events);
}

function abortAfterDiscard(state: MatchState, seat: Seat): AbortReason | null {
  const { players } = state;
  const kanOwners = players.filter(({ melds }) => melds.some(isKan));
  if (kanCount(state) === MAX_KANS && kanOwners.length > 1) return 'four-kans';
  if (players.length < 4) return null;
  if (players.every(({ riichi }) => riichi)) return 'four-riichi';

  const firstDiscard = players[seat]!.river[0]!.tile.type;
  const everyoneDiscardedTheSameWind =
    !state.interrupted &&
    isWind(firstDiscard) &&
    players.every(({ river }) => river.length === 1 && river[0]!.tile.type === firstDiscard);
  return everyoneDiscardedTheSameWind ? 'four-winds' : null;
}

const noChanges = (state: MatchState): number[] => state.points.map(() => 0);

const addChanges = (total: number[], changes: number[]): number[] =>
  total.map((value, seat) => value + changes[seat]!);

function abort(state: MatchState, reason: AbortReason, events: GameEvent[]): void {
  const outcome: HandOutcome = { type: 'abort', reason };
  finishHand(state, { outcome, changes: noChanges(state), dealerStays: true }, events);
}

/** Honba and deposits go to the first winner in turn order. */
function endWithWins(state: MatchState, wins: Win[], events: GameEvent[]): void {
  const { dealer, rules } = state;
  const changes = wins
    .map(({ seat, from, result }, order) =>
      settle({
        payment: result.payment,
        winner: seat,
        discarder: from,
        dealer,
        honba: order === 0 ? state.honba : 0,
        players: rules.players,
      }),
    )
    .reduce(addChanges);
  changes[wins[0]!.seat]! += state.deposits * RIICHI_COST;
  state.deposits = 0;
  const dealerStays = wins.some(({ seat }) => seat === dealer);
  finishHand(state, { outcome: { type: 'win', wins }, changes, dealerStays }, events);
}

function endExhausted(state: MatchState, events: GameEvent[]): void {
  const seats = state.players.map((_, seat) => seat);
  const tenpai = seats.filter((seat) => waitsOf(state, seat).length > 0);
  const nagashi = seats.filter((seat) =>
    state.players[seat]!.river.every(({ tile, called }) => isTerminalOrHonor(tile.type) && !called),
  );
  const dealerStays = tenpai.includes(state.dealer);
  const end: HandEnd =
    nagashi.length > 0
      ? {
          outcome: { type: 'nagashi', seats: nagashi },
          changes: nagashi.map((seat) => nagashiChanges(state, seat)).reduce(addChanges),
          dealerStays,
        }
      : {
          outcome: { type: 'exhaustive', tenpai },
          changes: tenpaiChanges(state, tenpai),
          dealerStays,
        };
  finishHand(state, end, events);
}

function nagashiChanges(state: MatchState, winner: Seat): number[] {
  const { dealer } = state;
  const { players } = state.rules;
  const { basic } = basicPoints(MANGAN_HAN, 30);
  const payment = paymentFor(basic, { by: 'tsumo', dealer: winner === dealer }, players);
  return settle({ payment, winner, dealer, honba: 0, players });
}

function tenpaiChanges(state: MatchState, tenpai: Seat[]): number[] {
  const { players, tenpaiPool } = state.rules;
  const notReady = players - tenpai.length;
  if (tenpai.length === 0 || notReady === 0) return noChanges(state);
  return state.points.map((_, seat) =>
    tenpai.includes(seat) ? tenpaiPool / tenpai.length : -tenpaiPool / notReady,
  );
}

function finishHand(state: MatchState, end: HandEnd, events: GameEvent[]): void {
  state.points = addChanges(state.points, end.changes);
  events.push({ type: 'hand-end', end });

  const { standings } = advance(state, end);
  if (!standings) {
    state.phase = { type: 'handEnd', end };
    return;
  }
  for (const { seat, points } of standings) state.points[seat] = points;
  state.deposits = 0;
  state.phase = { type: 'matchEnd', end, standings };
  events.push({ type: 'match-end', standings });
}
