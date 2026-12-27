<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    /** An emoji. */
    sign: string;
    title: string;
    children: Snippet;
  }

  let { sign, title, children }: Props = $props();

  const titleId = $props.id();
</script>

<section aria-labelledby={titleId}>
  <span class="sign" aria-hidden="true">{sign}</span>
  <div>
    <h2 id={titleId}>{title}</h2>
    {@render children()}
  </div>
</section>

<style>
  section {
    display: flex;
    gap: 0.9rem;
    max-width: 40rem;
    padding: 0.9rem 1rem;
    border: 2px solid var(--accent);
    border-radius: 0.75rem;
    background: var(--surface);
    color: var(--text);
  }

  .sign {
    font-size: 1.8rem;
    line-height: 1.2;
  }

  h2,
  section :global(p) {
    margin: 0;
  }

  h2 {
    font-size: 1.15rem;
  }

  section :global(p) {
    margin-top: 0.3rem;
  }

  section :global(ul) {
    margin: 0.2rem 0 0;
    padding-left: 1.2rem;
  }
</style>
