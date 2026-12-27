<script lang="ts">
  import { t } from '../app/language.svelte';
  import { ui } from '../content/ui';
</script>

<span>{t(ui.workInProgress)}</span>

<style>
  span {
    display: inline-block;
    padding: 0.1rem 0.5rem;
    border: 1px dashed var(--accent);
    border-radius: 999px;
    color: var(--text);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: normal;
    line-height: 1.4;
    vertical-align: middle;
    white-space: nowrap;
  }
</style>
