<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';

  let { onleave }: { onleave: () => void } = $props();
</script>

<button type="button" aria-label={t(ui.leaveGame)} title={t(ui.leaveGame)} onclick={onleave}>
  ✕
</button>

<style>
  button {
    width: 2.75rem;
    height: 2.75rem;
    border: 0;
    background: none;
    color: var(--text);
    font-size: 1.1rem;
    cursor: pointer;
  }
</style>
