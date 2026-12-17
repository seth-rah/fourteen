<script lang="ts">
  import type { Snippet } from 'svelte';
  import { ui } from '../../content/ui';
  import { coverPage } from '../../ui/coverPage';
  import ReferenceHost from '../reference/ReferenceHost.svelte';
  import type { Game } from './game.svelte';

  let { game, children }: { game: Game; children: Snippet } = $props();
</script>

<div class="stage" tabindex="-1" {@attach coverPage}>
  <ReferenceHost
    backLabel={ui.backToGame}
    onopen={() => game.pause()}
    onclose={() => game.resume()}
  >
    <div class="game">{@render children()}</div>
  </ReferenceHost>
</div>

<style>
  .stage {
    position: fixed;
    inset: 0;
    z-index: 10;
    container: stage / size;
    background: var(--background);
    outline: none;
  }

  .game {
    position: absolute;
    inset: 0;
    overflow: auto;
    isolation: isolate;
  }

  /* A phone held upright shows the table sideways, so it always gets the long edge. */
  @media (orientation: portrait) and (max-width: 40rem) {
    .stage {
      inset: 0 auto auto 100dvw;
      width: 100dvh;
      height: 100dvw;
      transform: rotate(90deg);
      transform-origin: top left;
    }

    .stage :global([popover]) {
      rotate: 90deg;
    }
  }
</style>
