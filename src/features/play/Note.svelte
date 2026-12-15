<script lang="ts">
  import type { Snippet } from 'svelte';

  let { label, children }: { label: string; children: Snippet } = $props();
</script>

<div role="status" aria-label={label}>{@render children()}</div>

<style>
  div {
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
</style>
