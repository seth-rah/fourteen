<script lang="ts">
  interface Props {
    label: string;
    tabs: { href: string; label: string; current: boolean }[];
  }

  let { label, tabs }: Props = $props();
</script>

<nav aria-label={label}>
  {#each tabs as tab (tab.href)}
    <a href={tab.href} aria-current={tab.current ? 'page' : undefined}>{tab.label}</a>
  {/each}
</nav>

<style>
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-block: 1rem;
  }

  a {
    display: grid;
    place-items: center;
    min-height: 2.5rem;
    padding-inline: 0.9rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--text);
    text-decoration: none;
  }

  a:hover {
    border-color: var(--accent);
  }

  [aria-current] {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 700;
  }
</style>
