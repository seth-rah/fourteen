import { coachTexts } from '../content/coach';
import { fill } from '../content/fill';
import type { Text } from '../content/types';
import type { Action } from '../engine/state';
import { bestArrangement, type Arrangement } from '../engine/arrangement';
import { codeOf, formatTiles, isHonor, type Tile, type TileCode } from '../engine/tiles';
import type { PlayerView } from '../engine/view';
import { positionNames, positionOf } from '../content/positions';
import {
  dangerOf,
  discardOptions,
  isValueType,
  shantenOf,
  threatsIn,
  unseenTiles,
  type Safety,
  type UsefulTile,
} from './analysis';
import {
  actionsOf,
  bestCall,
  chooseAction,
  evaluateCall,
  planDiscard,
  riskOf,
  discardableTiles,
  keepValue,
} from './bots';

export interface Advice {
  action: Action;
  /** A question that leads to the move, or null when there is nothing to work out. */
  nudge: Text | null;
  /** How the hand splits up, or null when blocks do not matter now. */
  blocks: Arrangement | null;
  reason: Text;
  /** Tiles that bring the hand closer after the move. */
  helpful: UsefulTile[];
}

const SAFETY_ORDER: Safety[] = [
  'unknown',
  'live-honor',
  'one-chance',
  'suji',
  'nakasuji',
  'no-chance',
  'used-up-honor',
  'genbutsu',
];

/** The weakest guarantee this tile has against anyone who may be tenpai. */
function safetyOf(tile: Tile, view: PlayerView): Safety {
  const unseen = unseenTiles(view);
  const levels = threatsIn(view).map(({ opponent }) =>
    SAFETY_ORDER.indexOf(dangerOf(tile.type, view, opponent, unseen).safety),
  );
  return SAFETY_ORDER[Math.min(...levels)]!;
}

/** Only an open hand can be complete on its own turn and still not win. */
const lacksYaku = (view: PlayerView): boolean =>
  shantenOf(view.hand) < 0 && actionsOf(view, 'tsumo').length === 0;

const copies = (view: PlayerView, tile: Tile): number =>
  view.hand.filter(({ type }) => type === tile.type).length;

function discardReason(view: PlayerView, action: Extract<Action, { type: 'discard' }>): Text {
  const tile = view.hand.find(({ id }) => id === action.tileId)!;
  const { option, isFolding } = planDiscard(view);
  if (action.riichi) return fill(coachTexts.riichi, { n: option.usefulCount });
  if (view.players[view.seat]!.riichi) return coachTexts.locked;
  if (isFolding) return coachTexts.fold[safetyOf(tile, view)];
  if (lacksYaku(view)) return coachTexts.noYaku;
  if (option.shanten === 0) return fill(coachTexts.tenpai, { n: option.usefulCount });
  if (isHonor(tile.type) && copies(view, tile) === 1) return coachTexts.loneHonor;
  return fill(coachTexts.efficient, { n: option.usefulCount });
}

function passReason(view: PlayerView): Text {
  const outcomes = actionsOf(view, 'chi', 'pon').map((action) => evaluateCall(view, action));
  if (outcomes.length === 0) return coachTexts.skipKan;
  const helpful = outcomes.filter(({ before, after }) => after < before);
  if (helpful.length === 0) return coachTexts.skipNoHelp;
  return helpful.some(({ plan }) => plan) ? coachTexts.skipStayClosed : coachTexts.skipNoYaku;
}

function callReason(view: PlayerView): Text {
  if (isValueType(view.offered!.tile.type, { view })) return coachTexts.callValue;
  return coachTexts.callPlan[bestCall(view)?.plan ?? 'tanyao'];
}

function reasonFor(view: PlayerView, action: Action): Text {
  switch (action.type) {
    case 'ron':
    case 'tsumo':
      return coachTexts.win;
    case 'discard':
      return discardReason(view, action);
    case 'pass':
      return passReason(view);
    case 'chi':
    case 'pon':
      return callReason(view);
    case 'kan':
      return coachTexts.kan;
    case 'kita':
      return coachTexts.kita;
    case 'kyuushu':
      return coachTexts.kyuushu;
  }
}

const marker = (codes: TileCode[]): string => `{${formatTiles(codes)}}`;

const PAIRS_WANTED = 7;
/** At most this far away, Seven Pairs or Thirteen Orphans are worth talking about. */
const NEAR = 2;

const pairsIn = (view: PlayerView): number =>
  [...Map.groupBy(view.hand, ({ type }) => type).values()].filter(({ length }) => length >= 2)
    .length;

/** Null when the hand is about to become one that is not made of blocks. */
function blocksOf(view: PlayerView): Arrangement | null {
  const arrangement = bestArrangement(view.hand.map(codeOf));
  const distance = shantenOf(view.hand);
  return distance <= NEAR && distance < arrangement.missing - 1 ? null : arrangement;
}

function nudgeAboutBlocks(view: PlayerView, blocks: Arrangement | null): Text {
  const { nudge } = coachTexts;
  if (lacksYaku(view)) return nudge.noYaku;
  if (!blocks) {
    const missingPairs = PAIRS_WANTED - pairsIn(view);
    return missingPairs === shantenOf(view.hand) + 1 ? nudge.pairs : nudge.orphans;
  }
  const { loose } = blocks;
  if (loose.length > 0) {
    return fill(loose.length === 1 ? nudge.looseOne : nudge.loose, { tiles: marker(loose) });
  }
  const wanted = Math.ceil(view.hand.length / 3);
  return blocks.blocks.length > wanted ? nudge.tooMany : nudge.break;
}

function nudgeAboutThreat(view: PlayerView): Text {
  const [first, ...others] = threatsIn(view);
  const { opponent } = others.reduce((a, b) => (b.weight > a.weight ? b : a), first!);
  const position = positionOf(opponent.seat, view.seat, view.playerCount);
  return fill(coachTexts.nudge.fold, { who: positionNames[position] });
}

type Lesson = Pick<Advice, 'nudge' | 'blocks' | 'helpful'>;

function lessonFor(view: PlayerView, action: Action): Lesson {
  const { nudge } = coachTexts;
  const plain: Lesson = { nudge: null, blocks: null, helpful: [] };
  switch (action.type) {
    case 'ron':
    case 'tsumo':
      return { ...plain, nudge: nudge.win };
    case 'discard': {
      const { option, isFolding } = planDiscard(view);
      if (isFolding) return { ...plain, nudge: nudgeAboutThreat(view) };
      const blocks = blocksOf(view);
      return {
        nudge: action.riichi ? nudge.riichi : nudgeAboutBlocks(view, blocks),
        blocks,
        helpful: option.useful,
      };
    }
    case 'chi':
    case 'pon':
    case 'pass':
      return {
        ...plain,
        nudge: fill(nudge.offer, { tile: marker([codeOf(view.offered!.tile)]) }),
        blocks: blocksOf(view),
      };
    case 'kan':
    case 'kita':
    case 'kyuushu':
      return plain;
  }
}

/** The move a strong player would make, with a question that leads there and one short reason. */
export function advise(view: PlayerView): Advice {
  const action = chooseAction(view, 'strong', 0);
  return { action, reason: reasonFor(view, action), ...lessonFor(view, action) };
}

/**
 * How another discard compares with the advised one, by default the best of the others.
 * Null when the advice is no discard or the tiles are of the same kind.
 */
export function compareDiscard(
  view: PlayerView,
  { action }: Advice,
  tileId: number | null,
): Text | null {
  if (action.type !== 'discard') return null;
  const typeOfTile = (id: number) => view.hand.find((tile) => tile.id === id)?.type;
  const options = discardOptions(view, discardableTiles(view));
  const advised = options.find(({ tile }) => tile.type === typeOfTile(action.tileId))!;
  const other =
    tileId === null
      ? options.find((option) => option !== advised)
      : options.find(({ tile }) => tile.type === typeOfTile(tileId));
  if (!other || other === advised) return null;

  const { compare } = coachTexts;
  const tile = marker([codeOf(other.tile)]);
  const isRiskier = riskOf(other.tile, view) > riskOf(advised.tile, view);
  if (planDiscard(view).isFolding && isRiskier) return fill(compare.riskier, { tile });
  if (other.shanten > advised.shanten) return fill(compare.slower, { tile });
  if (other.usefulCount < advised.usefulCount) {
    return fill(compare.fewer, { tile, n: other.usefulCount, best: advised.usefulCount });
  }
  if (isRiskier) return fill(compare.riskier, { tile });
  if (keepValue(other.tile, view) > keepValue(advised.tile, view)) {
    return fill(compare.worthMore, { tile });
  }
  return fill(compare.equal, { tile });
}
