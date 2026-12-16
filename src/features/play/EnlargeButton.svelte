<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';

  let { name, onclick }: { name: string; onclick: () => void } = $props();

  const label = $derived(t(ui.enlarge, { name }));
</script>

<button type="button" aria-label={label} title={label} {onclick}></button>

<style>
  button {
    position: absolute;
    inset: 0;
    border: 0;
    border-radius: 0.3rem;
    background: none;
    cursor: zoom-in;
    pointer-events: auto;
  }
</style>
