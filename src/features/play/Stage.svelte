<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
</script>

<div class="stage">{@render children()}</div>

<style>
  .stage {
    position: fixed;
    inset: 0;
    z-index: 10;
    container: stage / size;
    overflow: auto;
    background: var(--background);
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
