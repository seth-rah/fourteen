<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo, route } from '../../app/router.svelte';
  import { progress } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import DrillRound from './DrillRound.svelte';
  import { CARDS_PER_ROUND, drillById, drills } from './drills';

  const drill = $derived(drillById(route.path[0]));
</script>

{#if drill}
  {#key drill.id}<DrillRound {drill} />{/key}
{:else}
  <h1>{t(ui.drills)}</h1>
  <ul>
    {#each drills as { id, title, hint } (id)}
      {@const best = progress.drillBest[id]}
      <li>
        <a href={linkTo('drills', id)}>
          <span>
            <strong>{t(title)}</strong>
            <span class="hint">{t(hint)}</span>
          </span>
          {#if best !== undefined}
            <span class="best">
              {best === CARDS_PER_ROUND ? '✓ ' : ''}{t(ui.best)}
              {best}/{CARDS_PER_ROUND}
            </span>
          {/if}
        </a>
      </li>
    {/each}
  </ul>
{/if}

<style>
  ul {
    display: grid;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    padding: 0.8rem 1rem;
    border: 1px solid var(--line);
    border-radius: 0.6rem;
    background: var(--surface);
    color: var(--text);
    text-decoration: none;
  }

  a:hover {
    border-color: var(--accent);
  }

  strong,
  .hint {
    display: block;
  }

  .hint,
  .best {
    color: var(--muted);
  }

  .best {
    font-size: 0.9rem;
    white-space: nowrap;
  }
</style>
