import type { Rng } from '../../engine/rng';
import type { TileKind } from '../../engine/tiles';
import type { Card } from './card';
import type { Drill } from './drills';

const ATTEMPTS = 40;

/** Deals a round without asking about anything twice, as long as there is enough to ask. */
export function dealRound(
  { cards, makeCard }: Drill,
  rng: Rng,
  kinds: readonly TileKind[],
): Card[] {
  const round: Card[] = [];
  const isNew = ({ topic }: Card) => !round.some((card) => card.topic === topic);
  const isChange = ({ topic }: Card) => round.at(-1)?.topic !== topic;
  while (round.length < cards) {
    const isHard = round.length >= cards / 2;
    let card = makeCard(rng, isHard, kinds);
    for (let attempt = 1; attempt < ATTEMPTS && !isNew(card); attempt++) {
      card = makeCard(rng, isHard, kinds);
    }
    while (!isNew(card) && !isChange(card)) card = makeCard(rng, isHard, kinds);
    round.push(card);
  }
  return round;
}
