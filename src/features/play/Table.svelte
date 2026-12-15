<script lang="ts">
  import type { Snippet } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { advise, type Advice } from '../../ai/coach';
  import { waitsIn } from '../../ai/bots';
  import { ui } from '../../content/ui';
  import type { Action } from '../../engine/state';
  import { forcedAction } from '../../engine/view';
  import PlayableHand from '../../ui/PlayableHand.svelte';
  import TermPopover from '../../ui/TermPopover.svelte';
  import Tile from '../../ui/Tile.svelte';
  import { actionOptions } from './actionOptions';
  import AdviceLine from './AdviceLine.svelte';
  import Board from './Board.svelte';
  import OpenMeld from './OpenMeld.svelte';
  import type { Game } from './game.svelte';

  interface Props {
    game: Game;
    /** Always shows what a strong player would do. */
    coach?: boolean;
    /** Limits what the player may do, for lessons. */
    permits?: (action: Action) => boolean;
    onrefused?: (action: Action) => void;
    /** Draws attention to this tile of the own hand. */
    suggestedId?: number | null;
    /** Controls shown in the upper right corner. */
    menu?: Snippet;
    /** Shown at the lower left instead of the coach. */
    message?: Snippet;
  }

  let {
    game,
    coach = false,
    permits = () => true,
    onrefused,
    suggestedId = null,
    menu,
    message,
  }: Props = $props();

  let declares = $state(false);
  let selectedId = $state<number | null>(null);
  let hint = $state.raw<Advice | null>(null);

  const view = $derived(game.view);
  const own = $derived(view.players[view.seat]!);
  const options = $derived(game.mustAct ? actionOptions(view) : []);
  const discards = $derived(
    view.legal.filter((action) => action.type === 'discard' && Boolean(action.riichi) === declares),
  );
  const canRiichi = $derived(
    view.legal.some((action) => action.type === 'discard' && action.riichi),
  );
  const isOwnTurn = $derived(view.turn === view.seat);
  const advice = $derived(coach && game.mustAct && !own.riichi ? advise(view) : hint);
  const waits = $derived(waitsIn(view));
  const advisedId = $derived(advice?.action.type === 'discard' ? advice.action.tileId : null);

  function perform(action: Action) {
    if (!permits(action)) {
      onrefused?.(action);
      return;
    }
    declares = false;
    selectedId = null;
    hint = null;
    game.act(action);
  }

  const discard = (tileId: number) =>
    perform(declares ? { type: 'discard', tileId, riichi: true } : { type: 'discard', tileId });

  const isAllowed = (id: number) =>
    discards.some((action) => action.type === 'discard' && action.tileId === id);
</script>

<div class="table">
  <div class="left">
    <div class="status" role="group" aria-label={t(ui.doraIndicators)}>
      <span>Dora</span>
      {#each view.doraIndicators as indicator, index (index)}<Tile tile={indicator} />{/each}
      {#if view.honba > 0}<span>Honba {view.honba}</span>{/if}
      {#if view.deposits > 0}<span>{t(ui.deposits)} {view.deposits}</span>{/if}
    </div>
    {#if waits.length > 0 || view.furiten}
      <p class="status">
        {#if waits.length > 0}
          {t(ui.waitingFor)}
          {#each waits as { type, left } (type)}
            <span><Tile tile={type} /> × {left}</span>
          {/each}
        {/if}
        {#if view.furiten}<TermPopover id="furiten" />{/if}
      </p>
    {/if}
    <div class="note">
      {#if message}{@render message()}{:else if advice}<AdviceLine {advice} {view} />{/if}
    </div>
  </div>

  <div class="board"><Board {view} announcement={game.announcement} /></div>

  <div class="right">
    <div class="menu">{@render menu?.()}</div>
    <div class="actions">
      {#if canRiichi && isOwnTurn}
        <button
          type="button"
          class="button"
          class:primary={declares}
          aria-pressed={declares}
          onclick={() => (declares = !declares)}
        >
          Riichi
        </button>
      {/if}
      {#each options as { label, tiles, action, isWin }, index (index)}
        <button type="button" class="button" class:primary={isWin} onclick={() => perform(action)}>
          {label}
          {#if tiles.length > 0}
            <span class="uses">
              {#each tiles as tile, position (position)}<Tile {tile} />{/each}
            </span>
          {/if}
        </button>
      {/each}
      {#if game.mustAct && !advice && !message && !own.riichi}
        <button type="button" class="button quiet" onclick={() => (hint = advise(view))}>
          {t(ui.hint)}
        </button>
      {/if}
    </div>
  </div>

  <div class="own">
    <PlayableHand
      label={t(ui.yourHand)}
      tiles={view.hand}
      drawnId={view.drawnId}
      bind:selectedId
      allowed={isAllowed}
      highlightedId={suggestedId ?? advisedId}
      disabled={!isOwnTurn || forcedAction(view) !== undefined}
      ondiscard={discard}
    />
    <div class="melds">
      {#each { length: own.kita } as _, index (index)}<Tile tile="4z" />{/each}
      {#each own.melds as meld, index (index)}
        <OpenMeld {meld} owner={view.seat} players={view.playerCount} />
      {/each}
    </div>
  </div>
</div>

<style>
  .table {
    --hand-tile: min(calc(100cqw / 16.5), 14.5cqh, 4.4rem);
    --hand-height: calc(var(--hand-tile) * 1.36 + 1.2rem);
    --side: 10.5rem;
    /* The lowest strip of the board is free, so the hand may cover it. */
    --covered: 0.08;
    --board: min(
      calc((100cqh - var(--hand-height)) / (1 - var(--covered))),
      calc(100cqw - 2 * var(--side))
    );
    display: grid;
    grid-template: 'left board right' 1fr 'own own own' var(--hand-height) / 1fr auto 1fr;
    width: 100cqw;
    height: 100cqh;
    padding-inline: max(0.5rem, env(safe-area-inset-left));
    overflow: hidden;
    background: var(--felt);
  }

  .left,
  .right {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    min-width: 0;
    min-height: 0;
    padding-block: 0.5rem;
  }

  .left {
    grid-area: left;
  }

  .right {
    grid-area: right;
    align-items: flex-end;
  }

  .board {
    grid-area: board;
    align-self: center;
    margin-bottom: calc(var(--board) * var(--covered) * -1);
  }

  .status {
    --tile-width: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 0.5rem;
    align-items: center;
    margin: 0;
    font-size: 0.85rem;
  }

  .note {
    --tile-width: 1.4rem;
    margin-top: auto;
    overflow: auto;
  }

  .menu {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .actions {
    z-index: 1;
    display: flex;
    flex-wrap: wrap-reverse;
    gap: 0.5rem;
    justify-content: flex-end;
    margin-top: auto;
  }

  .actions .button {
    display: inline-flex;
    gap: 0.5rem;
    align-items: center;
    padding: 0.4rem 1rem;
  }

  .uses {
    --tile-width: 1.35rem;
    display: inline-flex;
  }

  .own {
    z-index: 1;
    grid-area: own;
    display: flex;
    gap: calc(var(--hand-tile) * 0.4);
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 0.3rem;
  }

  .melds {
    --tile-width: calc(var(--hand-tile) * 0.78);
    display: flex;
    gap: 0.4rem;
    align-items: flex-end;
  }

  .melds:empty {
    display: none;
  }
</style>
