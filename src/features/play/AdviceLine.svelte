<script lang="ts">
  import { t } from '../../app/language.svelte';
  import type { Advice } from '../../ai/coach';
  import type { Text } from '../../content/types';
  import { ui } from '../../content/ui';
  import type { PlayerView } from '../../engine/view';
  import RichText from '../../ui/RichText.svelte';
  import { moveName } from './actionOptions';
  import Note from './Note.svelte';

  interface Props {
    advice: Advice;
    view: PlayerView;
    /** The button that asks for more, to give it the focus. */
    moreButton?: HTMLButtonElement;
    onmore: () => void;
  }

  let { advice, view, moreButton = $bindable(), onmore }: Props = $props();

  const move = $derived(moveName(view, advice.action));
  const sentence = $derived<Text>({
    en: `${move}: ${advice.reason.en}`,
    de: `${move}: ${advice.reason.de}`,
  });
</script>

<div class="line">
  <Note label={t(ui.coach)}>
    <p><RichText text={sentence} /></p>
    {#if advice.aside}<p><RichText text={advice.aside} /></p>{/if}
    <button type="button" class="button" bind:this={moreButton} onclick={onmore}>
      {t(ui.more)}
    </button>
  </Note>
</div>

<style>
  .line {
    --tile-scale: 0.8;
  }
</style>
