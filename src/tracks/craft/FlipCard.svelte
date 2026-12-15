<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { TileCode } from '../../engine/tiles';
  import Tile from '../../ui/Tile.svelte';

  interface Props {
    front: Snippet;
    /** Shown on the back. */
    tile: TileCode;
    isFlipped: boolean;
    /** Milliseconds to wait before turning over. */
    delay?: number;
  }

  let { front, tile, isFlipped, delay = 0 }: Props = $props();
</script>

<span class="card" class:flipped={isFlipped} style:--delay="{delay}ms">
  <span class="side front" aria-hidden={isFlipped}>{@render front()}</span>
  <span class="side back" aria-hidden={!isFlipped}><Tile {tile} /></span>
</span>

<style>
  .card {
    --width: var(--tile-width, 3rem);
    display: grid;
    width: var(--width);
    height: calc(var(--width) * 1.36);
    flex: none;
    transform-style: preserve-3d;
  }

  .flipped {
    animation: turn-over 600ms ease-in-out var(--delay) both;
  }

  @keyframes turn-over {
    50% {
      transform: perspective(40rem) translateY(-12%) rotateY(90deg) scale(1.08);
    }
    to {
      transform: perspective(40rem) rotateY(180deg);
    }
  }

  .side {
    display: grid;
    grid-area: 1 / 1;
    place-items: center;
    min-width: 0;
    min-height: 0;
    backface-visibility: hidden;
  }

  .front {
    padding: 8%;
    border: 1px solid var(--line);
    border-radius: 0.35rem;
    background: var(--surface);
  }

  .back {
    transform: rotateY(180deg);
  }
</style>
