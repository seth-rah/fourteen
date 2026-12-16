<script lang="ts">
  import { t } from '../app/language.svelte';
  import { learningAids, learningNotice } from '../content/learningNotice';
  import RichText from './RichText.svelte';

  /** `listsAids` adds which help there is at the table. */
  let { listsAids = false }: { listsAids?: boolean } = $props();

  const titleId = $props.id();
</script>

<section aria-labelledby={titleId}>
  <span class="sign" aria-hidden="true">🎓</span>
  <div>
    <h2 id={titleId}>{t(learningNotice.title)}</h2>
    <p>{t(learningNotice.text)}</p>
    {#if listsAids}
      <p><strong>{t(learningNotice.aidsTitle)}</strong></p>
      <ul>
        {#each learningAids as aid (aid.en)}<li><RichText text={aid} /></li>{/each}
      </ul>
    {/if}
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
  p {
    margin: 0;
  }

  h2 {
    font-size: 1.15rem;
  }

  p {
    margin-top: 0.3rem;
  }

  ul {
    margin: 0.2rem 0 0;
    padding-left: 1.2rem;
  }
</style>
