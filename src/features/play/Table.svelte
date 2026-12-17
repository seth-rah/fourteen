<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { advise } from '../../ai/coach';
  import { isDora } from '../../ai/analysis';
  import { tileName } from '../../content/tileNames';
  import { ui } from '../../content/ui';
  import type { Action, Seat } from '../../engine/state';
  import { codeOf, NORTH, type TileCode } from '../../engine/tiles';
  import { forcedAction } from '../../engine/view';
  import DeadWall from '../../ui/DeadWall.svelte';
  import DoraPointer from '../../ui/DoraPointer.svelte';
  import PlayableHand from '../../ui/PlayableHand.svelte';
  import TermPopover from '../../ui/TermPopover.svelte';
  import Tile from '../../ui/Tile.svelte';
  import { actionOptions, type ActionOption } from './actionOptions';
  import AidTag from './AidTag.svelte';
  import AdviceLine from './AdviceLine.svelte';
  import Board from './Board.svelte';
  import CloseUp from './CloseUp.svelte';
  import CopiesNote from './CopiesNote.svelte';
  import EnlargeButton from './EnlargeButton.svelte';
  import HintPanel from './HintPanel.svelte';
  import OpenMeld from './OpenMeld.svelte';
  import SeatCloseUp from './SeatCloseUp.svelte';
  import WaitsPanel from './WaitsPanel.svelte';
  import WinShow from './WinShow.svelte';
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
  let isHintOpen = $state(false);
  let showsAnswer = $state(false);
  let hintButton = $state<HTMLButtonElement>();
  let moreButton = $state<HTMLButtonElement>();
  let focusedOption = $state.raw<ActionOption | null>(null);
  let enlarged = $state<Seat | 'dead-wall' | null>(null);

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
  const hasChoice = $derived(!own.riichi || options.length > 0);
  const canBeAdvised = $derived(game.mustAct && !message && hasChoice);
  const advice = $derived(canBeAdvised && (coach || isHintOpen) ? advise(view) : null);
  const advisedId = $derived(
    (coach || showsAnswer) && advice?.action.type === 'discard' ? advice.action.tileId : null,
  );
  /** An offer shows every own tile it could use; pointing at one button narrows that down. */
  const pointedOut = $derived.by(() => {
    if (focusedOption && options.includes(focusedOption)) return [focusedOption];
    return isOwnTurn ? [] : options;
  });
  const highlightedIds = $derived([
    ...[suggestedId ?? advisedId].filter((id) => id !== null),
    ...pointedOut.flatMap(({ ownTileIds }) => ownTileIds),
  ]);
  const selectedType = $derived(view.hand.find(({ id }) => id === selectedId)?.type ?? null);
  const isWorthHan = (tile: TileCode) => isDora(tile, view);
  const ownMeldTiles = $derived(own.kita + own.melds.flatMap(({ tiles }) => tiles).length);

  function perform(action: Action) {
    if (!permits(action)) {
      onrefused?.(action);
      return;
    }
    declares = false;
    selectedId = null;
    closeHint();
    game.act(action);
  }

  function openHint(withAnswer: boolean) {
    isHintOpen = true;
    showsAnswer = withAnswer;
  }

  function closeHint() {
    isHintOpen = false;
    showsAnswer = false;
  }

  async function dismissHint() {
    closeHint();
    await tick();
    (hintButton ?? moreButton)?.focus();
  }

  const discard = (tileId: number) =>
    perform(declares ? { type: 'discard', tileId, riichi: true } : { type: 'discard', tileId });

  const isAllowed = (id: number) =>
    discards.some((action) => action.type === 'discard' && action.tileId === id);

  function describeUse({ ownTileIds }: ActionOption): string {
    const tiles = view.hand
      .filter(({ id }) => ownTileIds.includes(id))
      .map((tile) => t(tileName(codeOf(tile))))
      .join(', ');
    const offered = !isOwnTurn && view.offered;
    return offered
      ? t(ui.callUses, { tiles, tile: t(tileName(codeOf(offered.tile))) })
      : t(ui.callUsesOwn, { tiles });
  }

  const closeEnlarged = () => (enlarged = null);
</script>

{#snippet deadWall(captions = false)}
  <DeadWall
    indicators={view.doraIndicators}
    replacementsTaken={view.replacementsTaken}
    {captions}
    pointedType={selectedType}
  />
{/snippet}

<div class="table" style:--tray-tiles={view.hand.length + ownMeldTiles * 0.8 + 3}>
  <div class="left">
    <div class="wall-info">
      <span class="heading"><TermPopover id="dead-wall" label={t(ui.deadWall)} /></span>
      <div class="dead-wall">
        {@render deadWall()}
        <EnlargeButton name={t(ui.deadWall)} onclick={() => (enlarged = 'dead-wall')} />
      </div>
      {#if view.honba > 0 || view.deposits > 0}
        <div class="status">
          {#if view.honba > 0}<span>Honba {view.honba}</span>{/if}
          {#if view.deposits > 0}<span>{t(ui.deposits)} {view.deposits}</span>{/if}
        </div>
      {/if}
    </div>
    <div class="notes">
      <AidTag />
      <WaitsPanel
        {view}
        {selectedId}
        isDeclaringRiichi={declares}
        isPlain={message !== undefined}
        onselect={(id) => (selectedId = id)}
      />
      {#if message}
        {@render message()}
      {:else}
        {#if selectedType}<CopiesNote {view} type={selectedType} />{/if}
        {#if advice && coach && !isHintOpen}
          <AdviceLine {advice} {view} bind:moreButton onmore={() => openHint(true)} />
        {/if}
      {/if}
    </div>
  </div>

  <div class="board">
    <Board
      {view}
      announcement={game.announcement}
      pointedType={selectedType}
      onenlarge={(seat) => (enlarged = seat)}
    />
  </div>

  <div class="right">{@render menu?.()}</div>

  <div class="own">
    <div class="tray">
      <div class="above">
        {#if advice && isHintOpen}
          <HintPanel {advice} {view} {selectedId} bind:showsAnswer onclose={dismissHint} />
        {/if}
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
          {#each options as option, index (index)}
            <button
              type="button"
              class="button"
              class:primary={option.isWin}
              class:quiet={option.action.type === 'pass'}
              onclick={() => perform(option.action)}
              onpointerenter={() => (focusedOption = option)}
              onpointerleave={() => (focusedOption = null)}
              onfocus={() => (focusedOption = option)}
              onblur={() => (focusedOption = null)}
            >
              {option.label}
              {#if option.meld}
                <span class="visually-hidden">{describeUse(option)}</span>
                <span class="uses" aria-hidden="true">
                  <OpenMeld
                    meld={option.meld}
                    owner={view.seat}
                    players={view.playerCount}
                    isOffer={!isOwnTurn}
                    isDora={isWorthHan}
                  />
                </span>
              {/if}
            </button>
          {/each}
          {#if canBeAdvised && !advice}
            <button
              type="button"
              class="button quiet"
              bind:this={hintButton}
              onclick={() => openHint(false)}
            >
              {t(ui.hint)}
            </button>
          {/if}
        </div>
      </div>
      <PlayableHand
        label={t(ui.yourHand)}
        tiles={view.hand}
        drawnId={view.drawnId}
        bind:selectedId
        allowed={isAllowed}
        {highlightedIds}
        isDora={(tile) => isWorthHan(codeOf(tile))}
        disabled={!isOwnTurn || forcedAction(view) !== undefined}
        ondiscard={discard}
      />
      <div class="melds">
        {#each { length: own.kita } as _, index (index)}<Tile tile={NORTH} isDora />{/each}
        {#each own.melds as meld, index (index)}
          <OpenMeld
            {meld}
            owner={view.seat}
            players={view.playerCount}
            pointedType={selectedType}
            isDora={isWorthHan}
          />
        {/each}
      </div>
    </div>
  </div>

  {#if game.shownWins}
    <WinShow
      wins={game.shownWins}
      viewer={game.viewer}
      players={view.playerCount}
      onfinish={() => game.endShow()}
    />
  {:else if enlarged === 'dead-wall'}
    <CloseUp label={t(ui.deadWall)} onclose={closeEnlarged}>
      {@render deadWall(true)}
      <div class="doras" role="group" aria-label="Dora">
        <TermPopover id="dora" />
        {#each view.doraIndicators as indicator, index (index)}
          <DoraPointer {indicator} players={view.playerCount} />
        {/each}
      </div>
    </CloseUp>
  {:else if enlarged !== null}
    <SeatCloseUp {view} seat={enlarged} onclose={closeEnlarged} />
  {/if}
</div>

<style>
  .table {
    --hand-tile: min(calc(100cqw / max(16.5, var(--tray-tiles))), 14.5cqh, 4.4rem);
    --hand-height: calc(var(--hand-tile) * 1.36 + 1.2rem);
    --side: 10.5rem;
    /* The lowest strip of the board is free, so the hand may cover it. */
    --covered: 0.08;
    --board: min(
      calc((100cqh - var(--hand-height)) / (1 - var(--covered))),
      calc(100cqw - 2 * var(--side))
    );
    position: relative;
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
    min-width: 0;
    min-height: 0;
    padding-block: 0.4rem;
  }

  /* Where there is little room, the notes lie over the dead wall instead of pushing it away. */
  .left {
    grid-area: left;
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  }

  .wall-info,
  .notes {
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    align-items: flex-start;
  }

  .wall-info {
    align-self: start;
  }

  .notes > :global(.aid:only-child) {
    display: none;
  }

  .notes {
    z-index: 1;
    align-self: end;
    max-height: 100%;
    overflow: auto;
  }

  .right {
    grid-area: right;
    display: flex;
    flex-wrap: wrap-reverse;
    gap: 0.1rem 0.4rem;
    align-items: center;
    align-self: start;
    justify-content: flex-end;
  }

  .heading {
    font-size: 0.85rem;
    line-height: 1.2;
  }

  .dead-wall {
    --tile-width: min(calc(var(--hand-tile) * 0.8), calc((100cqw - var(--board)) / 2 / 7.4));
    position: relative;
  }

  .board {
    grid-area: board;
    align-self: center;
    margin-bottom: calc(var(--board) * var(--covered) * -1);
  }

  .status {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 0.5rem;
    align-items: center;
    margin: 0;
    font-size: 0.85rem;
  }

  .above {
    position: absolute;
    inset: auto 0 100%;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    max-height: calc(100cqh - var(--hand-height));
    pointer-events: none;
  }

  .above > :global(*) {
    pointer-events: auto;
  }

  .actions {
    display: flex;
    flex: none;
    flex-wrap: wrap-reverse;
    align-self: flex-end;
    gap: 0.5rem;
    align-items: flex-end;
    justify-content: flex-end;
    width: max-content;
    max-width: 100%;
  }

  .actions .button {
    gap: 0.2rem;
    padding: 0.4rem 1.1rem;
    box-shadow: 0 3px 10px rgb(0 0 0 / 0.5);
  }

  .actions .button:not(.quiet) {
    min-height: 3.2rem;
    border: 2px solid var(--accent);
    font-size: 1.1rem;
    font-weight: 700;
    animation: call-attention 500ms ease-out;
  }

  .actions .button:not(.quiet, .primary) {
    background: var(--text);
    color: var(--background);
  }

  @keyframes call-attention {
    from {
      box-shadow: 0 0 0 0 var(--accent);
      transform: scale(0.85);
    }

    50% {
      box-shadow: 0 0 0 0.5rem color-mix(in srgb, var(--accent) 45%, transparent);
      transform: scale(1.05);
    }
  }

  .doras {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.2rem;
    align-items: center;
    justify-content: center;
  }

  .uses {
    display: inline-flex;
  }

  .own {
    z-index: 2;
    grid-area: own;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 0.3rem;
  }

  .tray {
    position: relative;
    display: flex;
    gap: calc(var(--hand-tile) * 0.4);
    align-items: flex-end;
    max-width: 100%;
  }

  .melds {
    --tile-scale: 0.8;
    display: flex;
    gap: 0.6rem;
    align-items: flex-end;
    margin-left: calc(var(--hand-tile) * 0.4);
    padding: 0.3rem;
    border-radius: 0.5rem;
    background: rgb(0 0 0 / 0.22);
  }

  .melds:empty {
    display: none;
  }
</style>
