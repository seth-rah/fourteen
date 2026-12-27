<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { notOfficialMinecraft } from '../../content/notices';
  import { ui } from '../../content/ui';
  import { creditGroups, REPOSITORY } from './credits';
</script>

<h1>{t(ui.credits)}</h1>
<p>{t(ui.madeBy)} <a href={REPOSITORY}>seth-rah</a>.</p>

{#each creditGroups as { title, credits } (title.en)}
  <h2>{t(title)}</h2>
  <ul>
    {#each credits as { name, url, note } (name)}
      <li>
        {#if url}<a href={url}>{name}</a>{:else}{name}{/if}
        <span>{t(note)}</span>
      </li>
    {/each}
  </ul>
{/each}

<h2>{t(ui.notAffiliatedTitle)}</h2>
<p>{t(ui.notAffiliated)}</p>
<p>{t(notOfficialMinecraft)}</p>

<style>
  h2 {
    margin: 1.75rem 0 0.4rem;
    font-size: 1.1rem;
  }

  ul {
    display: grid;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li span {
    color: var(--muted);
  }

  p {
    max-width: 38rem;
  }
</style>
