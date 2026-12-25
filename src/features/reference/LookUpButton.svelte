<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import { useLookUp } from './reference';

  const lookUp = useLookUp();
</script>

<button type="button" onclick={lookUp}>
  <span class="icon" aria-hidden="true">📖</span>
  {t(ui.lookUp)}
  <span class="visually-hidden">
    ({t(ui.dictionary)}, {t(ui.yaku)}, {t(ui.scoring)})
  </span>
</button>

<style>
  button {
    min-height: 2.25rem;
    padding: 0.2rem 0.7rem;
    border: 2px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
  }

  button:hover {
    border-color: var(--accent);
  }

  @media (width < 30rem) {
    button {
      padding-inline: 0.5rem;
    }

    .icon {
      display: none;
    }
  }
</style>
