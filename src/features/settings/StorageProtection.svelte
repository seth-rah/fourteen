<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { canBeKept, isKept, keepProgress } from '../../app/store.svelte';
  import { ui } from '../../content/ui';

  let state = $state<'isKept' | 'isNotKept' | 'keepRefused' | null>(null);

  $effect(() => {
    if (canBeKept()) void isKept().then((kept) => (state = kept ? 'isKept' : 'isNotKept'));
  });

  async function ask() {
    state = (await keepProgress()) ? 'isKept' : 'keepRefused';
  }
</script>

{#if state}
  <p role="status">{t(ui[state])}</p>
  {#if state !== 'isKept'}
    <button type="button" class="button" onclick={ask}>{t(ui.keepIt)}</button>
  {/if}
{/if}

<style>
  p {
    margin: 0;
  }

  button {
    justify-self: start;
  }
</style>
