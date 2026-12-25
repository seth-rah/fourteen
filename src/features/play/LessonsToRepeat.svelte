<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { ui } from '../../content/ui';
  import { standardTrack } from '../../tracks/standard';
  import { lessonsFor, type Mishap } from './mishaps';

  interface Props {
    mishaps: Mishap[];
    /** Called before a link leads away from the game. */
    onleave?: () => void;
  }

  let { mishaps, onleave }: Props = $props();
</script>

{#if mishaps.length > 0}
  <section aria-label={t(ui.lessonsToRepeat)}>
    <h2>{t(ui.lessonsToRepeat)}</h2>
    <ul>
      {#each lessonsFor(mishaps) as { id, title } (id)}
        <li>
          <a href={linkTo('learn', standardTrack.id, id)} onclick={onleave}>{t(title)}</a>
        </li>
      {/each}
    </ul>
  </section>
{/if}

<style>
  section {
    max-width: 38rem;
    margin-block: 1rem;
    padding: 0.8rem 1rem;
    border: 2px solid var(--accent);
    border-radius: 0.6rem;
    background: var(--surface);
  }

  h2 {
    margin: 0;
    font-size: 1.15rem;
  }

  ul {
    margin: 0.4rem 0 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: inline-block;
    padding-block: 0.5rem;
    font-weight: 600;
  }
</style>
