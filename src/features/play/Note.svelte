<script lang="ts">
  import type { Snippet } from 'svelte';

  let { label, children }: { label: string; children: Snippet } = $props();
</script>

<div role="status" aria-label={label}>{@render children()}</div>

<style>
  div {
    --tile-scale: 0.8;
    max-width: 34rem;
    padding: 0.4rem 0.8rem;
    border-left: 3px solid var(--accent);
    background: var(--surface);
    font-size: 0.95rem;
  }

  div :global(p) {
    margin: 0;
  }

  div :global(p + p),
  div :global(p + button) {
    margin-top: 0.5rem;
  }

  div :global(p + button) {
    position: sticky;
    bottom: 0.4rem;
  }

  @container (max-height: 30rem) {
    div {
      padding: 0.25rem 0.5rem;
      font-size: 0.9rem;
      line-height: 1.25;
    }

    div :global(p + p),
    div :global(p + button) {
      margin-top: 0.25rem;
    }

    div :global(p + button) {
      width: 100%;
      box-shadow: 0 0 0 0.4rem var(--surface);
    }
  }
</style>
