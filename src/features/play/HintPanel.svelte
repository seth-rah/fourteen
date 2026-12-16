<script lang="ts">
  import { onMount } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { compareDiscard, type Advice } from '../../ai/coach';
  import { ui } from '../../content/ui';
  import { partsOf } from '../../engine/arrangement';
  import { formatTiles } from '../../engine/tiles';
  import type { PlayerView } from '../../engine/view';
  import RichText from '../../ui/RichText.svelte';
  import Tile from '../../ui/Tile.svelte';
  import TileRows from '../../ui/TileRows.svelte';
  import { moveName } from './actionOptions';

  interface Props {
    advice: Advice;
    view: PlayerView;
    /** The tile the player thinks about discarding instead. */
    selectedId: number | null;
    showsAnswer: boolean;
    onclose: () => void;
  }

  let { advice, view, selectedId, showsAnswer = $bindable(), onclose }: Props = $props();

  const MOST_HELPFUL = 6;

  let panel = $state<HTMLElement>();

  const focusPanel = () => panel?.focus({ preventScroll: true });
  onMount(focusPanel);

  function showAnswer() {
    showsAnswer = true;
    focusPanel();
  }

  const { blocks } = $derived(advice);
  const move = $derived(moveName(view, advice.action));
  const helpful = $derived(
    advice.helpful.toSorted((a, b) => b.left - a.left).slice(0, MOST_HELPFUL),
  );
  const comparison = $derived(compareDiscard(view, advice, selectedId));
</script>

<section bind:this={panel} tabindex="-1" aria-label={t(ui.hint)}>
  <div class="content">
    {#if showsAnswer || !advice.nudge}
      <p>
        <strong><RichText text={{ en: move, de: move }} /></strong>
        <RichText text={advice.reason} />
      </p>
      {#if helpful.length > 0}
        <div class="helpful">
          <span>{t(ui.helpsNext)}</span>
          <ul aria-label={t(ui.helpsNext)}>
            {#each helpful as { type, left } (type)}
              <li><Tile tile={type} /> <span>× {left}</span></li>
            {/each}
          </ul>
        </div>
      {/if}
      {#if comparison}<p role="status"><RichText text={comparison} /></p>{/if}
    {:else}
      <div class="question">
        <p><strong><RichText text={advice.nudge} /></strong></p>
        <button type="button" class="button primary" onclick={showAnswer}>
          {t(ui.showMove)}
        </button>
      </div>
      {#if blocks}
        <p>
          {#if blocks.missing > 0}
            {blocks.missing === 1 ? t(ui.oneTileAway) : t(ui.tilesAway, { n: blocks.missing })}
          {/if}
          {t(ui.yourBlocks)}:
        </p>
        <TileRows rows={[partsOf(blocks).map(formatTiles).join('|')]} />
      {/if}
    {/if}
  </div>
  <button type="button" class="close" aria-label={t(ui.close)} onclick={onclose}>✕</button>
</section>

<style>
  section {
    display: flex;
    gap: 0.5rem;
    align-items: flex-start;
    max-width: 100%;
    min-height: 0;
    padding: 0.5rem 0.5rem 0.5rem 0.9rem;
    overflow: auto;
    border: 1px solid var(--line);
    border-left: 3px solid var(--accent);
    border-radius: 0.5rem;
    background: var(--surface);
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.5);
    font-size: 0.95rem;
    line-height: 1.3;
  }

  section:focus {
    outline: none;
  }

  .content {
    display: grid;
    gap: 0.4rem;
    justify-items: start;
  }

  p {
    margin: 0;
  }

  .question,
  .helpful,
  ul,
  li {
    display: flex;
    gap: 0.3rem 0.6rem;
    align-items: center;
  }

  .question,
  .helpful,
  ul {
    flex-wrap: wrap;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    gap: 0.2rem;
    font-weight: 700;
  }

  .close {
    position: sticky;
    top: 0;
    margin-left: auto;
    min-width: 2.4rem;
    min-height: 2.4rem;
    border: 0;
    background: none;
    color: var(--text);
    font-size: 1.1rem;
    cursor: pointer;
  }
</style>
