<script lang="ts" module>
  export type TileState = 'normal' | 'selected' | 'highlight' | 'dim' | 'crossed';
</script>

<script lang="ts">
  import { t } from '../app/language.svelte';
  import { settings } from '../app/store.svelte';
  import { tileMark } from '../content/tileNames';
  import { ui } from '../content/ui';
  import { isRedFive, type TileCode } from '../engine/tiles';
  import { useTileSkin } from './tileSkin';

  interface Props {
    tile: TileCode;
    state?: TileState;
    marks?: boolean;
    sideways?: boolean;
    faceDown?: boolean;
    /** Makes the tile shine, because it is worth an extra han. */
    isDora?: boolean;
  }

  let {
    tile,
    state = 'normal',
    marks = settings.tileMarks,
    sideways = false,
    faceDown = false,
    isDora = false,
  }: Props = $props();

  const themed = useTileSkin();
  const skin = $derived(themed.skin);
  const label = $derived(faceDown ? t(ui.faceDownTile) : themed.nameOf(tile));
  const faceUrl = $derived(`${import.meta.env.BASE_URL}tiles/${settings.tileSet}/${tile}.webp`);
</script>

<span class="slot" class:sideways role="img" aria-label={label} title={isDora ? 'Dora' : undefined}>
  {#if skin}
    <span class="themed {state}"><skin.View {tile} /></span>
  {:else}
    <span
      class="tile {settings.tileSet} {state}"
      class:face-down={faceDown}
      class:marked={marks}
      class:dora={isDora}
      class:turned={themed.isThemed}
    >
      {#if !faceDown}
        <img src={faceUrl} alt="" draggable="false" />
        {#if marks}
          <span class="mark" class:red={isRedFive(tile)} aria-hidden="true">
            {t(tileMark(tile))}
          </span>
        {/if}
        {#if isDora}<span class="sparkle" aria-hidden="true">✦</span>{/if}
      {/if}
    </span>
  {/if}
</span>

<style>
  .slot {
    --width: calc(var(--tile-width, var(--hand-tile)) * var(--tile-scale, 1));
    --height: calc(var(--width) * 1.36);
    display: inline-grid;
    grid-template: 100% / 100%;
    place-items: center;
    width: var(--width);
    height: var(--height);
    flex: none;
    vertical-align: middle;
  }

  .themed {
    position: relative;
    display: grid;
    width: 100%;
    height: 100%;
    border-radius: 0.2rem;
    transition: transform 150ms;
  }

  .themed.selected {
    outline: 3px solid var(--accent);
    transform: translateY(-12%);
  }

  .themed.highlight {
    outline: 2px solid var(--accent);
  }

  .themed.dim,
  .themed.crossed {
    opacity: 0.45;
  }

  .turned {
    animation: turn-over 450ms ease-out;
  }

  @keyframes turn-over {
    from {
      transform: rotateY(90deg);
    }
  }

  .slot.sideways {
    width: var(--height);
    height: var(--width);
  }

  .sideways > .tile {
    rotate: -90deg;
  }

  .tile {
    position: relative;
    display: block;
    width: var(--width);
    height: var(--height);
    border-radius: calc(var(--width) * 0.11);
    background: var(--tile-body);
    box-shadow:
      inset 0 calc(var(--width) * -0.05) 0 var(--tile-edge),
      inset 0 0 0 1px var(--tile-outline),
      0 1px 3px rgb(0 0 0 / 0.35);
    user-select: none;
    transition:
      transform 120ms ease-out,
      opacity 120ms ease-out;
  }

  .regular {
    --tile-body: #f7f3e8;
    --tile-edge: #d9cfb6;
    --tile-outline: rgb(90 75 40 / 0.22);
    --tile-ink: #23211c;
    --tile-red: #c8201f;
    --shine: #e8ae1e;
    --shine-ink: #a86f00;
  }

  .black {
    --tile-body: #262626;
    --tile-edge: #111;
    --tile-outline: rgb(255 255 255 / 0.3);
    --tile-ink: #f4f1ea;
    --tile-red: #ff6a5c;
    --shine: #f0bd3a;
    --shine-ink: #ffd873;
  }

  img {
    position: absolute;
    inset: 5% 8% 9%;
    width: 84%;
    height: 86%;
    object-fit: contain;
    pointer-events: none;
  }

  .marked img {
    inset: 22% 11% 7%;
    width: 78%;
    height: 71%;
  }

  .mark {
    position: absolute;
    top: 3%;
    right: 9%;
    color: var(--tile-ink);
    font-size: calc(var(--width) * 0.29);
    font-weight: 700;
    line-height: 1;
  }

  .mark.red {
    color: var(--tile-red);
  }

  .face-down {
    --tile-body: #b9772a;
    --tile-edge: #f7f3e8;
    background-image: repeating-linear-gradient(
      45deg,
      rgb(255 255 255 / 0.1) 0 12%,
      transparent 12% 24%
    );
  }

  .face-down.black {
    --tile-edge: #111;
  }

  .dora {
    box-shadow:
      inset 0 0 0 calc(var(--width) * 0.06) var(--shine),
      0 0 calc(var(--width) * 0.22) var(--shine);
  }

  .dora::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;
    background: linear-gradient(
        115deg,
        transparent 42%,
        rgb(255 255 255 / 0.85) 50%,
        transparent 58%
      )
      150% 0 / 300% 100% no-repeat;
    animation: shine 4s ease-in-out infinite;
    pointer-events: none;
  }

  @keyframes shine {
    from {
      background-position-x: 100%;
    }

    35%,
    to {
      background-position-x: 0%;
    }
  }

  .sparkle {
    position: absolute;
    bottom: 5%;
    left: 7%;
    color: var(--shine-ink);
    font-size: calc(var(--width) * 0.34);
    line-height: 1;
  }

  .selected {
    transform: translateY(-16%);
  }

  .selected,
  .highlight {
    outline: 3px solid var(--accent);
    outline-offset: 1px;
  }

  .dim {
    opacity: 0.35;
  }

  .crossed > * {
    opacity: 0.4;
  }

  .crossed::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top right,
      transparent 46%,
      var(--danger) 46% 54%,
      transparent 54%
    );
    border-radius: inherit;
  }
</style>
