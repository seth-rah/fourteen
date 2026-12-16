<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { learningNotice } from '../../content/learningNotice';
</script>

<span class="aid"><span aria-hidden="true">🎓</span> {t(learningNotice.aidTag)}</span>

<style>
  .aid {
    justify-self: start;
    padding: 0.1rem 0.5rem;
    border: 1px solid var(--accent);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text);
    font-size: 0.75rem;
    font-weight: 700;
    white-space: nowrap;
  }
</style>
