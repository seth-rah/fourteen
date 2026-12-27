import { createRng, deriveSeed, type Rng } from '../engine/rng';
import type { Action, Meld } from '../engine/state';
import {
  isHonor,
  isTerminalOrHonor,
  NORTH,
  suitOf,
  type Tile,
  type TileType,
} from '../engine/tiles';
import type { PlayerView } from '../engine/view';
import {
  dangerOf,
  discardOptions,
  doraCount,
  doraTypes,
  isSimple,
  isValueType,
  shantenOf,
  threatsIn,
  unseenTiles,
  type DiscardOption,
} from './analysis';

export type BotLevel = 'beginner' | 'normal' | 'strong';

export type ActionOf<Type extends Action['type']> = Extract<Action, { type: Type }>;
type CallAction = ActionOf<'chi' | 'pon'>;

const KOKUSHI_KINDS = 10;
const BEGINNER_SLIP = 0.2;
const BEGINNER_CALLS = 0.3;

export const actionsOf = <Type extends Action['type']>(
  view: PlayerView,
  ...types: Type[]
): ActionOf<Type>[] =>
  view.legal.filter((action): action is ActionOf<Type> => types.includes(action.type as Type));

const terminalKinds = (hand: Tile[]): number =>
  new Set(hand.map(({ type }) => type).filter(isTerminalOrHonor)).size;

const countType = (tiles: Tile[], type: TileType): number =>
  tiles.filter((tile) => tile.type === type).length;

const ownMelds = (view: PlayerView): Meld[] => view.players[view.seat]!.melds;

const hasOpened = (melds: Meld[]): boolean => melds.some(({ kind }) => kind !== 'ankan');

/** The yaku an open hand is heading for, or null when it would end up without one. */
export type OpenPlan = 'yakuhai' | 'tanyao' | 'honitsu' | 'toitoi';

function openPlan(view: PlayerView, hand: Tile[], meldTiles: Tile[][]): OpenPlan | null {
  const called = meldTiles.flat();
  const all = [...hand, ...called];
  const hasValueTriplet = all.some(
    ({ type }) => isValueType(type, { view }) && countType(all, type) >= 3,
  );
  if (hasValueTriplet) return 'yakuhai';

  const outsiders = hand.filter(({ type }) => !isSimple(type)).length;
  if (called.every(({ type }) => isSimple(type)) && outsiders <= 2) return 'tanyao';

  const suits = Map.groupBy(
    all.filter(({ type }) => !isHonor(type)),
    ({ type }) => suitOf(type),
  );
  const mainSuit = Math.max(...[...suits.values()].map((tiles) => tiles.length));
  const honors = all.filter(({ type }) => isHonor(type)).length;
  const calledSuits = new Set(
    called.map(({ type }) => suitOf(type)).filter((suit) => suit !== 'z'),
  );
  if (calledSuits.size <= 1 && mainSuit + honors >= all.length - 2) return 'honitsu';

  const onlyTriplets = meldTiles.every((tiles) => tiles[0]!.type === tiles[1]!.type);
  const pairs = [...Map.groupBy(hand, ({ type }) => type).values()].filter(
    (tiles) => tiles.length >= 2,
  ).length;
  return onlyTriplets && meldTiles.length + pairs >= 5 ? 'toitoi' : null;
}

export interface CallOutcome {
  action: CallAction;
  plan: OpenPlan | null;
  before: number;
  after: number;
  /** Useful tiles left once the best discard after the call is made. */
  usefulCount: number;
}

/** What the hand looks like after calling and then discarding well. */
export function evaluateCall(view: PlayerView, action: CallAction): CallOutcome {
  const own = view.hand.filter(({ id }) => action.tileIds.includes(id));
  const rest = view.hand.filter(({ id }) => !action.tileIds.includes(id));
  const meldTiles = [...ownMelds(view).map(({ tiles }) => tiles), [...own, view.offered!.tile]];
  const players = view.players.map((player) =>
    player.seat === view.seat
      ? { ...player, melds: [...player.melds, { kind: action.type, tiles: own }] }
      : player,
  );
  const [best] = discardOptions({ ...view, hand: rest, players });
  const kept = rest.filter(({ id }) => id !== best!.tile.id);
  return {
    action,
    plan: openPlan(view, kept, meldTiles),
    before: shantenOf(view.hand),
    after: best!.shanten,
    usefulCount: best!.usefulCount,
  };
}

const MIN_USEFUL_AFTER_CALL = 8;

/** Calls must help, keep a yaku and be worth giving up the closed hand. */
function isWorthCalling(view: PlayerView, outcome: CallOutcome): boolean {
  const { action, plan, before, after, usefulCount } = outcome;
  if (!plan || after >= before) return false;
  if (action.type === 'pon' && isValueType(view.offered!.tile.type, { view })) return true;
  const isOpen = hasOpened(ownMelds(view));
  const hasValue = doraCount(view.hand, view) >= 1 || after === 0;
  return (isOpen || hasValue) && usefulCount >= minUseful(after);
}

const minUseful = (shantenAfter: number): number =>
  shantenAfter === 0 ? 3 : MIN_USEFUL_AFTER_CALL;

export function bestCall(view: PlayerView): CallOutcome | null {
  const worthwhile = actionsOf(view, 'chi', 'pon')
    .map((action) => evaluateCall(view, action))
    .filter((outcome) => isWorthCalling(view, outcome));
  return worthwhile.sort((a, b) => a.after - b.after || b.usefulCount - a.usefulCount)[0] ?? null;
}

/** What makes a tile worth keeping, the strongest reason first. */
const KEEP_REASONS = ['dora', 'red', 'yaku', 'connects'] as const;
export type KeepReason = (typeof KEEP_REASONS)[number];

const keepWeights = ({ type, red }: Tile, view: PlayerView): Record<KeepReason, number> => ({
  dora: doraTypes(view).includes(type) ? 6 : 0,
  red: red ? 6 : 0,
  yaku: isValueType(type, { view }) ? 2 : 0,
  connects: isHonor(type) ? 0 : isTerminalOrHonor(type) ? 1 : 3,
});

/** Breaks ties between equally fast discards: lone honors go first, dora and red fives last. */
const keepValue = (tile: Tile, view: PlayerView): number =>
  Object.values(keepWeights(tile, view)).reduce((sum, weight) => sum + weight, 0);

const canBeTriplet = ({ type }: Tile, view: PlayerView): boolean =>
  countType(view.hand, type) + (unseenTiles(view).get(type) ?? 0) >= 3;

/** Why one tile should rather stay than another, or undefined when it should not. */
export function reasonToKeep(tile: Tile, over: Tile, view: PlayerView): KeepReason | undefined {
  if (keepValue(tile, view) <= keepValue(over, view)) return undefined;
  const [own, other] = [keepWeights(tile, view), keepWeights(over, view)];
  return KEEP_REASONS.find(
    (reason) => own[reason] > other[reason] && (reason !== 'yaku' || canBeTriplet(tile, view)),
  );
}

const speedScore = (option: DiscardOption, view: PlayerView): number =>
  -100 * option.shanten + option.usefulCount - 0.6 * keepValue(option.tile, view);

const byScore =
  (score: (option: DiscardOption) => number) =>
  (a: DiscardOption, b: DiscardOption): number =>
    score(b) - score(a);

export const discardableTiles = (view: PlayerView): Tile[] => {
  const ids = new Set(actionsOf(view, 'discard').map(({ tileId }) => tileId));
  return view.hand.filter(({ id }) => ids.has(id));
};

const fastestFirst = (view: PlayerView): DiscardOption[] =>
  discardOptions(view, discardableTiles(view)).sort(byScore((option) => speedScore(option, view)));

/** Weighted risk of a discard against everyone who may be tenpai. */
export function riskOf(tile: Tile, view: PlayerView): number {
  const unseen = unseenTiles(view);
  return threatsIn(view).reduce(
    (sum, { opponent, weight }) =>
      sum + weight * dangerOf(tile.type, view, opponent, unseen).percent,
    0,
  );
}

function estimatedHan(view: PlayerView): number {
  const melds = ownMelds(view);
  const all = [...view.hand, ...melds.flatMap(({ tiles }) => tiles)];
  const riichi = hasOpened(melds) ? 0 : 1.5;
  const valueTriplets = new Set(
    all
      .map(({ type }) => type)
      .filter((type) => isValueType(type, { view }) && countType(all, type) >= 3),
  ).size;
  const tanyao = all.filter(({ type }) => !isSimple(type)).length <= 1 ? 1 : 0;
  return riichi + valueTriplets + tanyao + doraCount(all, view);
}

/** How much risk in percent a hand at this distance and value is worth. */
function acceptableRisk(view: PlayerView, best: DiscardOption): number {
  const han = estimatedHan(view);
  if (best.shanten === 0) return 8 + 4 * han;
  if (best.shanten === 1) return 2 + 2 * han;
  return han >= 5 ? 5 : 2;
}

export interface DiscardPlan {
  option: DiscardOption;
  isFolding: boolean;
}

/** Pushes while the hand is worth the risk, otherwise plays the safest tile. */
export function planDiscard(view: PlayerView): DiscardPlan {
  const options = fastestFirst(view);
  const best = options[0]!;
  if (threatsIn(view).length === 0) return { option: best, isFolding: false };

  const risks = new Map(options.map(({ tile }) => [tile.id, riskOf(tile, view)]));
  const riskFor = ({ tile }: DiscardOption) => risks.get(tile.id)!;
  const limit = acceptableRisk(view, best);
  const affordable = options.filter(
    (option) => option.shanten === best.shanten && riskFor(option) <= limit,
  );
  if (affordable[0]) {
    const balanced = affordable.sort(
      byScore((option) => speedScore(option, view) - riskFor(option)),
    );
    return { option: balanced[0]!, isFolding: false };
  }
  const safest = options.sort(
    byScore((option) => -10 * riskFor(option) + speedScore(option, view) / 100),
  );
  return { option: safest[0]!, isFolding: true };
}

const riichiWith = (view: PlayerView, tile: Tile): ActionOf<'discard'> | undefined =>
  actionsOf(view, 'discard').find(({ tileId, riichi }) => riichi && tileId === tile.id);

const wantsKokushi = (view: PlayerView): boolean => terminalKinds(view.hand) >= KOKUSHI_KINDS;

/** North is only worth keeping for Kokushi or when three of them already form a Triplet. */
const keepsNorth = (view: PlayerView): boolean =>
  wantsKokushi(view) || countType(view.hand, NORTH) === 3;

/** A Kan from the own hand, as opposed to one that takes a discard. */
export const ownKans = (view: PlayerView): ActionOf<'kan'>[] =>
  actionsOf(view, 'kan').filter(({ kind }) => kind !== 'daiminkan');

export const kanKeepsPace = (view: PlayerView, { tileIds }: ActionOf<'kan'>): boolean =>
  shantenOf(view.hand.filter(({ id }) => !tileIds.includes(id))) <= shantenOf(view.hand);

const worthwhileKan = (view: PlayerView, isThreatened: boolean): Action | undefined =>
  ownKans(view).find(
    (kan) => kanKeepsPace(view, kan) && (!isThreatened || view.players[view.seat]!.riichi),
  );

const winningAction = (view: PlayerView): Action | undefined => actionsOf(view, 'tsumo', 'ron')[0];

function toDiscard(view: PlayerView, option: DiscardOption): Action {
  return riichiWithWait(view, option) ?? { type: 'discard', tileId: option.tile.id };
}

const riichiWithWait = (view: PlayerView, option: DiscardOption): Action | undefined =>
  option.usefulCount > 0 ? riichiWith(view, option.tile) : undefined;

function ownTurn(view: PlayerView, level: BotLevel, rng: Rng): Action {
  const [abort] = actionsOf(view, 'kyuushu');
  if (abort && !wantsKokushi(view)) return abort;
  const [kita] = actionsOf(view, 'kita');
  if (kita && !keepsNorth(view)) return kita;
  const kan = worthwhileKan(view, level === 'strong' && threatsIn(view).length > 0);
  if (kan) return kan;

  if (level === 'strong') {
    const { option, isFolding } = planDiscard(view);
    return isFolding ? { type: 'discard', tileId: option.tile.id } : toDiscard(view, option);
  }
  const options = fastestFirst(view);
  const slips = level === 'beginner' && options.length > 1 && rng() < BEGINNER_SLIP;
  return toDiscard(view, options[slips ? 1 : 0]!);
}

function answerOffer(view: PlayerView, level: BotLevel, rng: Rng): Action {
  const pass: Action = { type: 'pass' };
  const call = bestCall(view);
  if (!call) return pass;
  if (level === 'beginner') return rng() < BEGINNER_CALLS ? call.action : pass;
  const mustFold = level === 'strong' && threatsIn(view).length > 0 && call.after > 0;
  return mustFold ? pass : call.action;
}

/** A different number for every decision of a match, also for a call and the discard after it. */
function seedFor(view: PlayerView, seed: number): number {
  const discards = view.players.reduce((sum, { river }) => sum + river.length, 0);
  const moment = [view.roundWind, view.dealer, view.honba, view.liveTilesLeft, discards];
  return [...moment, view.hand.length].reduce(deriveSeed, seed + view.seat);
}

/** Decides like a player would, from nothing but what that player can see. */
export function chooseAction(view: PlayerView, level: BotLevel, seed: number): Action {
  const win = winningAction(view);
  if (win) return win;
  const rng = createRng(seedFor(view, seed));
  return view.offered ? answerOffer(view, level, rng) : ownTurn(view, level, rng);
}

/** Leaves out a Ron that only simplified rules allow, so that Genbutsu stay safe. */
const heedFuriten = (view: PlayerView): PlayerView =>
  view.furiten ? { ...view, legal: view.legal.filter(({ type }) => type !== 'ron') } : view;

/** What a bot does at the table. */
export const botAction = (view: PlayerView, level: BotLevel, seed: number): Action =>
  chooseAction(heedFuriten(view), level, seed);
