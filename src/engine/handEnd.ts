import { RIICHI_COST } from './rules';
import type { HandEnd, MatchState, Standing } from './state';

interface NextHand {
  roundWind: number;
  dealer: number;
  honba: number;
}

interface Advance {
  next: NextHand;
  /** Present when the match is over. */
  standings?: Standing[];
}

/** Decides what follows a finished hand: the next deal, or the end of the match. */
export function advance(state: MatchState, end: HandEnd): Advance {
  const next = nextHand(state, end);
  return isMatchOver(state, end, next) ? { next, standings: rank(state) } : { next };
}

function nextHand(state: MatchState, end: HandEnd): NextHand {
  const { roundWind, dealer, rules } = state;
  const honbaGrows = end.dealerStays || end.outcome.type !== 'win';
  const honba = honbaGrows ? state.honba + 1 : 0;
  if (end.dealerStays) return { roundWind, dealer, honba };
  const isLastDealer = dealer + 1 === rules.players;
  return {
    roundWind: isLastDealer ? roundWind + 1 : roundWind,
    dealer: isLastDealer ? 0 : dealer + 1,
    honba,
  };
}

function isMatchOver(state: MatchState, end: HandEnd, next: NextHand): boolean {
  const { points, rules, roundWind, dealer } = state;
  if (points.some((value) => value < 0)) return true;

  const lastWind = rules.length === 'east' ? 0 : 1;
  const targetReached = points.some((value) => value >= rules.targetPoints);
  if (roundWind > lastWind) return targetReached || next.roundWind > lastWind + 1;

  const isFinalHand = roundWind === lastWind && dealer === rules.players - 1;
  if (!isFinalHand) return false;
  if (!end.dealerStays) return targetReached;
  const dealerLeads = rank(state)[0]!.seat === dealer;
  return end.outcome.type !== 'abort' && dealerLeads && points[dealer]! >= rules.targetPoints;
}

/** Orders seats by points; ties go to the seat that started closer to East. */
function rank(state: MatchState): Standing[] {
  const { points, rules, deposits } = state;
  const order = points.map((_, seat) => seat).sort((a, b) => points[b]! - points[a]! || a - b);
  return order.map((seat, index) => {
    const leftoverDeposits = index === 0 ? deposits * RIICHI_COST : 0;
    const finalPoints = points[seat]! + leftoverDeposits;
    return {
      seat,
      points: finalPoints,
      place: index + 1,
      score: (finalPoints - rules.startPoints) / 1000 + rules.placementBonus[index]!,
    };
  });
}
