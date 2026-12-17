<script lang="ts">
  import { formatNumber, t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import type { Seat } from '../../engine/state';
  import { NORTH, type TileType } from '../../engine/tiles';
  import type { PlayerView } from '../../engine/view';
  import type { Announcement } from './game.svelte';
  import EnlargeButton from './EnlargeButton.svelte';
  import OpenMeld from './OpenMeld.svelte';
  import River from './River.svelte';
  import { positionNames, positionOf } from '../../content/positions';
  import { windMarks, windNames } from '../../content/tileNames';
  import Tile from '../../ui/Tile.svelte';

  interface Props {
    view: PlayerView;
    announcement?: Announcement | null;
    /** Points out every tile of this type. */
    pointedType?: TileType | null;
    onenlarge: (seat: Seat) => void;
  }

  let { view, announcement = null, pointedType = null, onenlarge }: Props = $props();

  const seats = $derived(
    view.players.map((player) => ({
      player,
      position: positionOf(player.seat, view.seat, view.playerCount),
    })),
  );
  const acting = $derived(view.turn ?? view.offered?.from);
  const roundName = $derived(`${t(windNames[view.roundWind]!)} ${view.dealer + 1}`);
</script>

<div class="board">
  <div class="centre">
    <p class="round">
      <strong>{roundName}</strong>
      <span>{t(ui.tilesLeft, { n: view.liveTilesLeft })}</span>
    </p>
    {#each seats as { player, position } (player.seat)}
      <p
        class="info {position}"
        class:acting={acting === player.seat}
        aria-current={acting === player.seat}
      >
        <span class="wind" title={t(windNames[player.seatWind]!)}>
          {t(windMarks[player.seatWind]!)}
        </span>
        <span class="visually-hidden">{t(positionNames[position])}</span>
        {formatNumber(player.points)}
        {#if player.riichi}<span class="stick" role="img" aria-label="Riichi"></span>{/if}
      </p>
    {/each}
  </div>

  {#each seats as { player, position } (player.seat)}
    <section class="side {position}" aria-label={t(positionNames[position])}>
      <div class="river">
        <River
          tiles={player.river}
          label={t(ui.discardsOf, { name: t(positionNames[position]) })}
          offeredId={view.offered?.from === player.seat ? view.offered.tile.id : null}
          {pointedType}
        />
        {#if player.river.length > 0}
          <EnlargeButton name={t(positionNames[position])} onclick={() => onenlarge(player.seat)} />
        {/if}
      </div>
      {#if position !== 'bottom'}
        <div class="rack">
          <span class="backs" aria-hidden="true">
            {#each { length: player.handSize } as _, index (index)}<Tile
                tile="1z"
                faceDown
              />{/each}
          </span>
          <span class="melds">
            {#each { length: player.kita } as _, index (index)}
              <Tile tile={NORTH} state={pointedType === NORTH ? 'highlight' : 'normal'} />
            {/each}
            {#each player.melds as meld, index (index)}
              <OpenMeld {meld} owner={player.seat} players={view.playerCount} {pointedType} />
            {/each}
          </span>
        </div>
      {/if}
    </section>
  {/each}

  {#if announcement}
    {#key announcement}
      <p class="call {positionOf(announcement.seat, view.seat, view.playerCount)}" role="status">
        {announcement.word}
      </p>
    {/key}
  {/if}
</div>

<style>
  .board {
    position: relative;
    container-type: size;
    width: var(--board);
    height: var(--board);
  }

  .centre {
    position: absolute;
    inset: 32.2%;
    display: grid;
    place-items: center;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    background: var(--surface);
    font-size: max(0.65rem, 2.6cqw);
  }

  p {
    margin: 0;
  }

  .round {
    display: grid;
    justify-items: center;
    line-height: 1.25;
  }

  .round span {
    color: var(--muted);
    font-size: 0.9em;
  }

  .info {
    position: absolute;
    display: flex;
    gap: 0.35em;
    align-items: center;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    white-space: nowrap;
  }

  .info.bottom {
    bottom: 5%;
  }

  .info.top {
    top: 5%;
  }

  .info.right {
    right: 9%;
    transform: translateX(50%) rotate(-90deg);
  }

  .info.left {
    left: 9%;
    transform: translateX(-50%) rotate(90deg);
  }

  .wind {
    display: grid;
    place-items: center;
    width: 1.5em;
    height: 1.5em;
    border-radius: 0.3em;
    background: var(--line);
  }

  .acting .wind {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    background: var(--accent);
    color: var(--on-accent);
  }

  .stick {
    width: 2.2em;
    height: 0.45em;
    border-radius: 1em;
    background: radial-gradient(circle at center, #d33 0.14em, #f7f3e6 0.16em);
  }

  .side {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .side.right {
    transform: rotate(-90deg);
  }

  .side.top {
    transform: rotate(180deg);
  }

  .side.left {
    transform: rotate(90deg);
  }

  .river {
    --tile-width: 5.8cqw;
    position: absolute;
    top: 68.3%;
    left: 32.3%;
  }

  .rack {
    --tile-width: 4.1cqw;
    position: absolute;
    right: 11%;
    bottom: 0.8%;
    left: 11%;
    display: flex;
    gap: 1cqw;
    align-items: flex-end;
    justify-content: space-between;
  }

  .backs,
  .melds {
    display: flex;
    align-items: flex-end;
  }

  .melds {
    --tile-width: 4.6cqw;
    gap: 1cqw;
  }

  .melds {
    margin-left: auto;
  }

  .call {
    position: absolute;
    z-index: 2;
    padding: 0.35em 0.9em;
    border-radius: 999px;
    background: var(--accent);
    color: var(--on-accent);
    font-size: max(1rem, 5cqw);
    font-weight: 800;
    animation: call-in 200ms ease-out;
    translate: -50% -50%;
  }

  .call.bottom {
    top: 80%;
    left: 50%;
  }

  .call.top {
    top: 20%;
    left: 50%;
  }

  .call.right {
    top: 50%;
    left: 80%;
  }

  .call.left {
    top: 50%;
    left: 20%;
  }

  @keyframes call-in {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
  }
</style>
