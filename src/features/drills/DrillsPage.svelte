<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo, route } from '../../app/router.svelte';
  import { progress } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import WorkInProgressTag from '../../ui/WorkInProgressTag.svelte';
  import DrillRound from './DrillRound.svelte';
  import { drillById, drills } from './drills';

  const drill = $derived(drillById(route.path[0]));
</script>

{#if drill}
  {#key drill.id}<DrillRound {drill} />{/key}
{:else}
  <div class="title">
    <h1>{t(ui.drills)}</h1>
    <WorkInProgressTag />
  </div>
  <ul>
    {#each drills as { id, title, hint, cards } (id)}
      {@const best = progress.drillBest[id]}
      <li>
        <a href={linkTo('drills', id)}>
          <span>
            <strong>{t(title)}</strong>
            <span class="hint">{t(hint)}</span>
          </span>
          {#if best !== undefined}
            <span class="best">
              {best === cards ? '✓ ' : ''}{t(ui.best)}
              {best}/{cards}
            </span>
          {/if}
        </a>
      </li>
    {/each}
  </ul>
{/if}

<style>
  .title {
    display: flex;
    flex-wrap: wrap;
    gap: 0.2rem 0.7rem;
    align-items: center;
  }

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
