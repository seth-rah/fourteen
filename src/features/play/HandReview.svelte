<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { fill } from '../../content/fill';
  import { mishapTexts } from '../../content/mishaps';
  import { leadingName, terms } from '../../content/terms';
  import { ui } from '../../content/ui';
  import RichText from '../../ui/RichText.svelte';
  import AidTag from './AidTag.svelte';
  import { distinctMishaps, entriesFor, lessonsFor, type Mishap } from './mishaps';

  let { mishaps }: { mishaps: Mishap[] } = $props();
</script>

{#if mishaps.length > 0}
  <section aria-label={t(ui.handReview)}>
    <AidTag />
    <h2>{t(ui.handReview)}</h2>
    {#each distinctMishaps(mishaps) as { id, values } (id)}
      <p><RichText text={fill(mishapTexts[id].story, values)} /></p>
    {/each}
    <p>{t(ui.readAbout)}</p>
    <ul class="entries">
      {#each entriesFor(mishaps) as entry (entry)}
        <li><a href={linkTo('dictionary', entry)}>{t(leadingName(terms[entry]))}</a></li>
      {/each}
    </ul>
    <p>{t(ui.lessonsAfterGame)}</p>
    <ul>
      {#each lessonsFor(mishaps) as { id, title } (id)}
        <li>{t(title)}</li>
      {/each}
    </ul>
  </section>
{/if}

<style>
  section {
    --tile-scale: 0.8;

    display: grid;
    gap: 0.5rem;
    max-width: 38rem;
    margin-block: 1rem;
    padding: 0.8rem 1rem;
    border: 2px solid var(--accent);
    border-radius: 0.6rem;
    background: var(--surface);
  }

  h2,
  p,
  ul {
    margin: 0;
  }

  h2 {
    font-size: 1.15rem;
  }

  ul {
    padding-left: 1.2rem;
  }

  .entries {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.25rem;
    padding: 0;
    list-style: none;
  }

  a {
    display: inline-block;
    padding-block: 0.4rem;
    font-weight: 600;
  }
</style>
