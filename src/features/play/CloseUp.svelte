<script lang="ts">
  import type { Snippet } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';

  interface Props {
    label: string;
    onclose: () => void;
    children: Snippet;
  }

  let { label, onclose, children }: Props = $props();

  function holdFocus(button: HTMLButtonElement) {
    const opener = document.activeElement;
    button.focus();
    return () => {
      if (opener instanceof HTMLElement) opener.focus();
    };
  }

  const closeOnEscape = ({ key }: KeyboardEvent) => {
    if (key === 'Escape') onclose();
  };
</script>

<svelte:window onkeydown={closeOnEscape} />

<div class="close-up" role="dialog" aria-modal="true" aria-label={label}>
  <div class="content">
    <h2>{label}</h2>
    {@render children()}
    <button type="button" class="button primary" {@attach holdFocus} onclick={onclose}>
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
