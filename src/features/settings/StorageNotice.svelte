<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { declineToKeep, keepProgress } from '../../app/store.svelte';
  import { ui } from '../../content/ui';

  const titleId = $props.id();
</script>

<section aria-labelledby={titleId}>
  <h2 id={titleId}>{t(ui.keepTitle)}</h2>
  <p>{t(ui.keepPurpose)}</p>
  <p>{t(ui.keepDeclined)}</p>
  <div class="row">
    <button type="button" class="button primary" onclick={keepProgress}>{t(ui.keepIt)}</button>
    <button type="button" class="button" onclick={declineToKeep}>{t(ui.notNow)}</button>
  </div>
</section>

<style>
  section {
    position: sticky;
    bottom: 0.75rem;
    z-index: 1;
    display: grid;
    gap: 0.6rem;
    width: min(40rem, 100% - 1.5rem);
    margin: 1rem auto;
    padding: 1rem;
    border: 2px solid var(--accent);
    border-radius: 0.75rem;
    background: var(--surface);
    box-shadow: 0 4px 20px rgb(0 0 0 / 40%);
  }

  h2,
  p {
    margin: 0;
  }

  h2 {
    font-size: 1.1rem;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }
</style>
