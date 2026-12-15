import type { Action } from '../../engine/state';
import { codeOf, type TileCode } from '../../engine/tiles';
import type { PlayerView } from '../../engine/view';

export interface ActionOption {
  label: string;
  /** Own tiles this option uses, to tell two ways of calling apart. */
  tiles: TileCode[];
  action: Action;
  isWin?: boolean;
}

const LABELS: Record<Exclude<Action['type'], 'discard'>, string> = {
  tsumo: 'Tsumo',
  ron: 'Ron',
  kan: 'Kan',
  pon: 'Pon',
  chi: 'Chi',
  kita: 'Kita',
  kyuushu: 'Kyuushu Kyuuhai',
  pass: 'Skip',
};

/** Everything besides a plain discard that the player may do now. */
export const actionOptions = (view: PlayerView): ActionOption[] =>
  view.legal.flatMap((action) => {
    if (action.type === 'discard') return [];
    const ids = 'tileIds' in action ? action.tileIds : [];
    return {
      label: LABELS[action.type],
      tiles: view.hand.filter(({ id }) => ids.includes(id)).map(codeOf),
      action,
      isWin: action.type === 'tsumo' || action.type === 'ron',
    };
  });
