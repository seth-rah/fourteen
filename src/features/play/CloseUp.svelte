<script lang="ts">
  import type { Snippet } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import { coverPage } from '../../ui/coverPage';
  import { isTermOpen } from '../../ui/termCard';

  interface Props {
    label: string;
    onclose: () => void;
    children: Snippet;
  }

  let { label, onclose, children }: Props = $props();

  const closeOnEscape = ({ key }: KeyboardEvent) => {
    if (key === 'Escape' && !isTermOpen()) onclose();
  };
</script>

<svelte:window onkeydown={closeOnEscape} />

<div
  class="close-up"
  role="dialog"
  aria-modal="true"
  aria-label={label}
  tabindex="-1"
  {@attach coverPage}
>
  <div class="content">
    <h2>{label}</h2>
    {@render children()}
    <button type="button" class="button primary" onclick={onclose}>
      {t(ui.close)}
    </button>
  </div>
</div>

<style>
  .close-up {
    position: absolute;
    inset: 0;
    z-index: 5;
    display: grid;
    overflow: auto;
    outline: none;
    background: color-mix(in srgb, var(--felt) 92%, transparent);
  }

  .content {
    display: grid;
    gap: 0.75rem;
    justify-items: center;
    margin: auto;
    padding: 1rem;
  }

  h2 {
    margin: 0;
    font-size: 1.1rem;
  }
</style>
