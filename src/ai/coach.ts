import { coachTexts } from '../content/coach';
import type { Text } from '../content/types';
import type { Action } from '../engine/state';
import { isHonor, type Tile } from '../engine/tiles';
import type { PlayerView } from '../engine/view';
import { dangerOf, isValueType, threatsIn, unseenTiles, type Safety } from './analysis';
import { bestCall, chooseAction, evaluateCall, actionsOf, planDiscard } from './bots';

export interface Advice {
  action: Action;
  reason: Text;
}

const fill = (text: Text, values: Record<string, string | number>): Text => ({
  en: replaceAll(text.en, values),
  de: replaceAll(text.de, values),
});

const replaceAll = (text: string, values: Record<string, string | number>): string =>
  Object.entries(values).reduce(
    (filled, [name, value]) => filled.replaceAll(`{${name}}`, String(value)),
    text,
  );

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

const copies = (view: PlayerView, tile: Tile): number =>
  view.hand.filter(({ type }) => type === tile.type).length;

function discardReason(view: PlayerView, action: Extract<Action, { type: 'discard' }>): Text {
  const tile = view.hand.find(({ id }) => id === action.tileId)!;
  const { option, isFolding } = planDiscard(view);
  if (action.riichi) return fill(coachTexts.riichi, { n: option.usefulCount });
  if (view.players[view.seat]!.riichi) return coachTexts.locked;
  if (isFolding) return coachTexts.fold[safetyOf(tile, view)];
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

/** The move a strong player would make, with one short reason. */
export function advise(view: PlayerView): Advice {
  const action = chooseAction(view, 'strong', 0);
  return { action, reason: reasonFor(view, action) };
}
