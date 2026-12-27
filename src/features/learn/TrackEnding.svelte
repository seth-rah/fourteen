<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { ui } from '../../content/ui';
  import type { Track } from '../../tracks/types';

  interface Props {
    ending: NonNullable<Track['ending']>;
    heading?: HTMLElement;
  }

  let { ending, heading = $bindable() }: Props = $props();
</script>

<section>
  <h1 tabindex="-1" bind:this={heading}>{t(ending.title)}</h1>
  {#each ending.text as paragraph (paragraph.en)}
    <p>{t(paragraph)}</p>
  {/each}
  <div class="onward">
    <a class="button primary" href={linkTo('learn')}>{t(ui.toMainTutorial)}</a>
    <a class="button" href={linkTo()}>{t(ui.toHome)}</a>
  </div>
</section>

<style>
  section {
    display: grid;
    gap: 1.1rem;
    justify-items: center;
    padding-block: 1.5rem;
    text-align: center;
    text-wrap: balance;
  }

  h1,
  p {
    max-width: 38rem;
    margin: 0;
  }

  h1 {
    font-size: 1.75rem;
  }

  p {
    font-size: 1.125rem;
  }

  .onward {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    justify-content: center;
  }
</style>
