import { coachTexts } from '../content/coach';
import { fill } from '../content/fill';
import type { Text } from '../content/types';
import type { Action } from '../engine/state';
import {
  arrangementOf,
  bestArrangement,
  finishingTypes,
  unfinishedBlocks,
  type Arrangement,
} from '../engine/arrangement';
import {
  codeOf,
  formatTiles,
  isHonor,
  rankOf,
  suitOf,
  typeOf,
  type Tile,
  type TileCode,
  type TileType,
} from '../engine/tiles';
import type { PlayerView, PublicPlayer } from '../engine/view';
import { positionNames, positionOf } from '../content/positions';
import {
  dangerOf,
  discardOptions,
  isValueType,
  shantenOf,
  threatsIn,
  unseenTiles,
  type DiscardOption,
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
  kanKeepsPace,
  ownKans,
  reasonToKeep,
  type ActionOf,
} from './bots';
import { hasOpenHand, hasYakuWhenComplete } from './readiness';

export interface Advice {
  action: Action;
  /** A question that leads to the move, or null when there is nothing to work out. */
  nudge: Text | null;
  /** How the hand splits up, or null when blocks do not matter now. */
  blocks: Arrangement | null;
  reason: Text;
  /** Why another move that looks tempting is not advised. */
  aside: Text | null;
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

/** A complete hand that may not win. Right after a call it may not win either, but can have a yaku. */
const lacksYaku = (view: PlayerView): boolean =>
  shantenOf(view.hand) < 0 &&
  actionsOf(view, 'tsumo').length === 0 &&
  (view.drawnId !== null || !hasYakuWhenComplete(view));

const copies = (view: PlayerView, tile: Tile): number =>
  view.hand.filter(({ type }) => type === tile.type).length;

const marker = (codes: TileCode[]): string => `{${formatTiles(codes)}}`;

const join = (...sentences: Text[]): Text => ({
  en: sentences.map(({ en }) => en).join(' '),
  de: sentences.map(({ de }) => de).join(' '),
});

const blocksWanted = (handSize: number): number => Math.ceil(handSize / 3);

/** How the hand splits up around a discard, and whether that tile is loose or part of a spare block. */
interface DiscardBlocks {
  arrangement: Arrangement;
  spare: TileCode[] | null;
}

/** Shows the hand so that the discard is what the split itself suggests giving away. */
function blocksAround(hand: TileCode[], discard: TileCode): DiscardBlocks {
  const holdsDiscard = (codes: TileCode[]) =>
    codes.some((code) => typeOf(code) === typeOf(discard));
  const best = bestArrangement(hand);
  if (holdsDiscard(best.loose)) return { arrangement: best, spare: null };
  const spare = unfinishedBlocks(best.blocks).find(holdsDiscard);
  if (spare && best.blocks.length > blocksWanted(hand.length)) return { arrangement: best, spare };
  const { blocks, loose } = bestArrangement(hand.toSpliced(hand.indexOf(discard), 1));
  return { arrangement: arrangementOf(blocks, [...loose, discard]), spare: null };
}

const copiesLeft = (view: PlayerView, types: TileType[]): number => {
  const unseen = unseenTiles(view);
  return types.reduce((sum, type) => sum + (unseen.get(type) ?? 0), 0);
};

const isNeighbour = (type: TileType, other: TileType): boolean =>
  type !== other &&
  !isHonor(type) &&
  suitOf(type) === suitOf(other) &&
  Math.abs(rankOf(type) - rankOf(other)) <= 2;

/** What this tile does, or rather does not do, for the hand. */
function whyThisTile(view: PlayerView, tile: Tile): Text {
  const { why } = coachTexts;
  const hand = view.hand.map(codeOf);
  const { arrangement, spare } = blocksAround(hand, codeOf(tile));
  if (spare) {
    const left = copiesLeft(view, finishingTypes(spare));
    const isWeakest = unfinishedBlocks(arrangement.blocks).every(
      (block) => block === spare || copiesLeft(view, finishingTypes(block)) > left,
    );
    return fill(isWeakest ? why.weakestBlock : why.spareBlock, {
      wanted: blocksWanted(hand.length),
      n: arrangement.blocks.length,
      block: marker(spare),
      tiles: marker(finishingTypes(spare)),
      left,
    });
  }
  const isAlone = copies(view, tile) === 1;
  if (isHonor(tile.type) && isAlone) return why.loneHonor;
  const hasNeighbours = view.hand.some(({ type }) => isNeighbour(tile.type, type));
  const reason = hasNeighbours ? why.neighboursBusy : isAlone ? why.isolated : why.tooManyCopies;
  return fill(reason, { tile: marker([codeOf(tile)]) });
}

/** How many tiles still help after this discard, and why it is worth it when others leave more. */
function whyThisSpeed(view: PlayerView, option: DiscardOption): Text {
  const { speed, keep } = coachTexts;
  const others = discardOptions(view, discardableTiles(view)).filter(
    ({ tile, shanten }) => tile.type !== option.tile.type && shanten === option.shanten,
  );
  const fastest = others[0];
  const n = option.usefulCount;
  if (!fastest || fastest.usefulCount < n) return fill(speed.most, { n });
  if (fastest.usefulCount === n) return fill(speed.tied, { n });

  const tile = marker([codeOf(option.tile)]);
  const other = marker([codeOf(fastest.tile)]);
  const threat = mainThreat(view);
  if (threat && riskOf(fastest.tile, view) > riskOf(option.tile, view)) {
    return fill(speed.safer, { other, tile, who: nameOf(threat, view) });
  }
  const counts = { other, n, best: fastest.usefulCount };
  const reason = reasonToKeep(fastest.tile, option.tile, view);
  return reason
    ? fill(speed.worthIt, { ...counts, why: fill(keep[reason], { tile: other }) })
    : fill(speed.close, counts);
}

function discardReason(view: PlayerView, action: ActionOf<'discard'>): Text {
  const tile = view.hand.find(({ id }) => id === action.tileId)!;
  const { option, isFolding } = planDiscard(view);
  if (action.riichi) return fill(coachTexts.riichi, { n: option.usefulCount });
  if (view.players[view.seat]!.riichi) return coachTexts.locked;
  if (isFolding) return coachTexts.fold[safetyOf(tile, view)];
  if (lacksYaku(view)) return coachTexts.noYaku;
  if (option.shanten === 0) return fill(coachTexts.tenpai, { n: option.usefulCount });
  if (!blocksOf(view)) return whyThisSpeed(view, option);
  return join(whyThisTile(view, tile), whyThisSpeed(view, option));
}

function passReason(view: PlayerView): Text {
  const outcomes = actionsOf(view, 'chi', 'pon').map((action) => evaluateCall(view, action));
  const helpful = outcomes.filter(({ before, after }) => after < before);
  if (helpful.length === 0) return coachTexts.skipNoHelp;
  if (!helpful.some(({ plan }) => plan)) return coachTexts.skipNoYaku;
  if (bestCall(view)) return coachTexts.skipDanger;
  return hasOpenHand(view) ? coachTexts.skipFewLeft : coachTexts.skipStayClosed;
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

/** A question about the weakest part of the hand, with the split it refers to. */
function questionAbout(view: PlayerView, discard: Tile): Pick<Advice, 'nudge' | 'blocks'> {
  const { nudge } = coachTexts;
  const blocks = blocksOf(view);
  if (lacksYaku(view)) return { nudge: nudge.noYaku, blocks };
  if (!blocks) {
    const missingPairs = PAIRS_WANTED - pairsIn(view);
    const isNearPairs = missingPairs === shantenOf(view.hand) + 1;
    return { nudge: isNearPairs ? nudge.pairs : nudge.orphans, blocks };
  }
  const hand = view.hand.map(codeOf);
  const { arrangement, spare } = blocksAround(hand, codeOf(discard));
  if (spare) {
    const counts = { n: arrangement.blocks.length, wanted: blocksWanted(hand.length) };
    return { nudge: fill(nudge.extra, counts), blocks: arrangement };
  }
  const { loose } = arrangement;
  return {
    nudge: fill(loose.length === 1 ? nudge.looseOne : nudge.loose, { tiles: marker(loose) }),
    blocks: arrangement,
  };
}

/** The opponent most likely to win soon. */
function mainThreat(view: PlayerView): PublicPlayer | null {
  const [first, ...others] = threatsIn(view);
  return first ? others.reduce((a, b) => (b.weight > a.weight ? b : a), first).opponent : null;
}

const nameOf = ({ seat }: PublicPlayer, view: PlayerView): Text =>
  positionNames[positionOf(seat, view.seat, view.playerCount)];

/** The hand with the four tiles of a Kan as one finished block. */
function kanQuestion(view: PlayerView, { kind, tileIds }: ActionOf<'kan'>) {
  const used = view.hand.filter(({ id }) => tileIds.includes(id)).map(codeOf);
  const { blocks, loose, ...distance } = bestArrangement(
    view.hand.filter(({ id }) => !tileIds.includes(id)).map(codeOf),
  );
  const quad = Array.from({ length: 4 }, (_, index) => used[index] ?? typeOf(used[0]!));
  const { fourAlike, fitsPon } = coachTexts.nudge;
  return {
    nudge: fill(kind === 'ankan' ? fourAlike : fitsPon, { tile: marker([typeOf(used[0]!)]) }),
    blocks: { ...distance, loose, blocks: [quad, ...blocks] },
  };
}

/** Why a possible Kan is better left alone. */
function asideAboutKan(view: PlayerView, action: Action): Text | null {
  const [kan] = ownKans(view);
  if (!kan || action.type !== 'discard') return null;
  const tile = marker(view.hand.filter(({ id }) => id === kan.tileIds[0]).map(({ type }) => type));
  if (!kanKeepsPace(view, kan)) return fill(coachTexts.kanNeeded, { tile });
  const threat = mainThreat(view);
  return threat && fill(coachTexts.kanRisky, { tile, who: nameOf(threat, view) });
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
      if (isFolding) {
        return { ...plain, nudge: fill(nudge.fold, { who: nameOf(mainThreat(view)!, view) }) };
      }
      const question = questionAbout(view, option.tile);
      return {
        ...question,
        nudge: action.riichi ? nudge.riichi : question.nudge,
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
      return { ...plain, ...kanQuestion(view, action) };
    case 'kita':
    case 'kyuushu':
      return plain;
  }
}

/** The move a strong player would make, with a question that leads there and one short reason. */
export function advise(view: PlayerView): Advice {
  const action = chooseAction(view, 'strong', 0);
  return {
    action,
    reason: reasonFor(view, action),
    aside: asideAboutKan(view, action),
    ...lessonFor(view, action),
  };
}

/** More lost tiles than this are only counted, not named. */
const LOST_NAMED = 4;

const optionFor = (options: DiscardOption[], type: TileType | undefined) =>
  options.find(({ tile }) => tile.type === type);

/**
 * How another discard compares with the advised one: by default a loose tile the hint points at,
 * or else the best of the others.
 * Null when the advice is no discard or the tiles are of the same kind.
 */
export function compareDiscard(
  view: PlayerView,
  { action, blocks }: Advice,
  tileId: number | null,
): Text | null {
  if (action.type !== 'discard') return null;
  const typeOfTile = (id: number) => view.hand.find((tile) => tile.id === id)?.type;
  const options = discardOptions(view, discardableTiles(view));
  const advised = optionFor(options, typeOfTile(action.tileId))!;
  const others = options.filter((option) => option !== advised);
  const looseTypes = blocks?.loose.map(typeOf) ?? [];
  const other =
    tileId === null
      ? (others.find(({ tile }) => looseTypes.includes(tile.type)) ?? others[0])
      : optionFor(options, typeOfTile(tileId));
  if (!other || other === advised) return null;

  const { compare, keep } = coachTexts;
  const tile = marker([codeOf(other.tile)]);
  const isRiskier = riskOf(other.tile, view) > riskOf(advised.tile, view);
  if (planDiscard(view).isFolding && isRiskier) return fill(compare.riskier, { tile });
  if (other.shanten > advised.shanten) return fill(compare.slower, { tile });
  if (other.usefulCount < advised.usefulCount) {
    const lost = advised.useful
      .map(({ type }) => type)
      .filter((type) => !other.useful.some((useful) => useful.type === type));
    const counts = { tile, n: other.usefulCount, best: advised.usefulCount };
    return lost.length > LOST_NAMED
      ? fill(compare.fewer, counts)
      : fill(compare.loses, { ...counts, lost: marker(lost) });
  }
  if (isRiskier) return fill(compare.riskier, { tile });
  const reason = reasonToKeep(other.tile, advised.tile, view);
  return reason
    ? fill({ en: `${keep[reason].en}.`, de: `${keep[reason].de}.` }, { tile })
    : fill(compare.equal, { tile });
}
