import { formatNumber } from '../../app/language.svelte';
import { fill } from '../../content/fill';
import { nextHandTexts, type DealerStory } from '../../content/nextHand';
import { positionOf, sentenceNames } from '../../content/positions';
import type { Text } from '../../content/types';
import { advance } from '../../engine/handEnd';
import { HONBA_PER_PAYER } from '../../engine/rules';
import type { HandEnd, MatchState, Seat } from '../../engine/state';

function dealerStory({ outcome, dealerStays }: HandEnd): DealerStory {
  if (!dealerStays) return nextHandTexts.dealerChanges;
  if (outcome.type === 'win') return nextHandTexts.dealerWon;
  return outcome.type === 'abort' ? nextHandTexts.handReplayed : nextHandTexts.dealerReady;
}

/** What a hand means for the next one: payments, dealer, Honba and round. */
export function notesOnNextHand(state: MatchState, end: HandEnd, viewer: Seat): Text[] {
  const { rules } = state;
  const { next } = advance(state, end);
  const notes: Text[] = [];

  const hasPayments = end.changes.some((change) => change !== 0);
  if (end.outcome.type === 'exhaustive' && hasPayments) {
    notes.push(fill(nextHandTexts.tenpaiPayments, { points: formatNumber(rules.tenpaiPool) }));
  }

  const { own, other } = dealerStory(end);
  const who = sentenceNames[positionOf(next.dealer, viewer, rules.players)];
  notes.push(next.dealer === viewer ? own : fill(other, { who }));

  if (next.honba > 0) {
    const points = next.honba * HONBA_PER_PAYER * (rules.players - 1);
    notes.push(fill(nextHandTexts.honbaUp, { n: next.honba, points: formatNumber(points) }));
  } else if (state.honba > 0) {
    notes.push(nextHandTexts.honbaReset);
  }

  if (next.roundWind > state.roundWind) {
    notes.push(fill(nextHandTexts.southRound, { target: formatNumber(rules.targetPoints) }));
  }
  return notes;
}
