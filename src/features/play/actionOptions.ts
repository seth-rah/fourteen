import { t } from '../../app/language.svelte';
import { ui } from '../../content/ui';
import type { Action, Meld } from '../../engine/state';
import { codeOf, compareTiles } from '../../engine/tiles';
import type { PlayerView } from '../../engine/view';

export interface ActionOption {
  label: string;
  /** Tiles of the own hand this option uses. */
  ownTileIds: number[];
  /** The block that would lie on the table afterwards. */
  meld?: Meld;
  action: Action;
  isWin?: boolean;
}

const JAPANESE_NAMES = {
  tsumo: 'Tsumo',
  ron: 'Ron',
  kan: 'Kan',
  pon: 'Pon',
  chi: 'Chi',
  kita: 'Kita',
  kyuushu: 'Kyuushu Kyuuhai',
};

const actionName = (type: Exclude<Action['type'], 'discard'>): string =>
  type === 'pass' ? t(ui.pass) : JAPANESE_NAMES[type];

/** Names a move, with the tile of a discard as a marker for rich text. */
export function moveName(view: PlayerView, action: Action): string {
  if (action.type !== 'discard') return actionName(action.type);
  const tile = view.hand.find(({ id }) => id === action.tileId);
  const code = tile ? `{${codeOf(tile)}}` : '';
  return action.riichi ? `Riichi ${code}` : t(ui.discardTile, { tile: code });
}

type CallAction = Extract<Action, { type: 'chi' | 'pon' | 'kan' }>;

function meldAfter(view: PlayerView, action: CallAction): Meld {
  const kind = action.type === 'kan' ? action.kind : action.type;
  const own = view.hand.filter(({ id }) => (action.tileIds as number[]).includes(id));
  if (kind === 'ankan') return { kind, tiles: own };
  if (kind === 'shouminkan') {
    const pon = view.players[view.seat]!.melds.find(
      (meld) => meld.kind === 'pon' && meld.tiles[0]!.type === own[0]!.type,
    )!;
    return { ...pon, kind, tiles: [...pon.tiles, ...own] };
  }
  const { tile, from } = view.offered!;
  return { kind, tiles: [...own, tile].sort(compareTiles), calledTileId: tile.id, from };
}

const isCall = (action: Action): action is CallAction =>
  action.type === 'chi' || action.type === 'pon' || action.type === 'kan';

/** Everything besides a plain discard that the player may do now. */
export const actionOptions = (view: PlayerView): ActionOption[] =>
  view.legal.flatMap((action) =>
    action.type === 'discard'
      ? []
      : {
          label: actionName(action.type),
          ownTileIds: isCall(action) ? action.tileIds : [],
          meld: isCall(action) ? meldAfter(view, action) : undefined,
          action,
          isWin: action.type === 'tsumo' || action.type === 'ron',
        },
  );
