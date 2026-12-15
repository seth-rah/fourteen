<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';

  /** Only iPhones and iPads know this property; they offer no install button of their own. */
  const isOpenInSafari = 'standalone' in navigator && navigator.standalone === false;
</script>

{#if isOpenInSafari}<p>{t(ui.installHint)}</p>{/if}

<style>
  p {
    margin-top: 1.5rem;
    color: var(--muted);
  }
</style>
