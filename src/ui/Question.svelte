<script lang="ts">
  import { t } from '../app/language.svelte';
  import { isWrongAnswer, type Answer, type WrongAnswer } from '../content/question';
  import type { Text } from '../content/types';
  import { ui } from '../content/ui';
  import { parseTiles } from '../engine/tiles';
  import RichText from './RichText.svelte';
  import Tile from './Tile.svelte';

  interface Props {
    options: (Answer | WrongAnswer)[];
    correct: number;
    why: Text;
    marks?: boolean;
    onanswer: (isRight: boolean) => void;
  }

  let { options, correct, why, marks, onanswer }: Props = $props();

  let chosen = $state<number | null>(null);

  const chosenOption = $derived(chosen === null ? undefined : options[chosen]);

  function answer(index: number) {
    if (chosen !== null) return;
    chosen = index;
    onanswer(index === correct);
  }

  const verdictOf = (index: number) => {
    if (chosen === null) return undefined;
    if (index === correct) return 'right';
    return index === chosen ? 'wrong' : 'rest';
  };
</script>

{#snippet reason(verdict: 'right' | 'wrong', title: Text, text: Text)}
  <div class={['reason', verdict]}>
    <span class="sign" aria-hidden="true">{verdict === 'right' ? '✓' : '✗'}</span>
    <p>
      <strong>{t(title)}</strong>
      <RichText {text} namesYakuInFull />
    </p>
  </div>
{/snippet}

<div class="options" role="group" aria-label={t(ui.answers)}>
  {#each options as option, index (index)}
    <button
      type="button"
      class={verdictOf(index)}
      aria-disabled={chosen !== null}
      onclick={() => answer(index)}
    >
      {#if 'tiles' in option}
        <span class="tiles">
          {#each parseTiles(option.tiles) as tile, position (position)}<Tile
              {tile}
              {marks}
            />{/each}
        </span>
      {:else}
        <span><RichText text={option.label} /></span>
      {/if}
      {#if verdictOf(index) === 'right'}<span class="badge" aria-hidden="true">✓</span>{/if}
      {#if verdictOf(index) === 'wrong'}<span class="badge" aria-hidden="true">✗</span>{/if}
    </button>
  {/each}
</div>
<div class="reasons" role="status">
  {#if chosenOption && isWrongAnswer(chosenOption)}
    {@render reason('wrong', ui.wrong, chosenOption.whyNot)}
    {@render reason('right', ui.rightAnswer, why)}
  {:else if chosenOption}
    {@render reason('right', ui.right, why)}
  {/if}
</div>

<style>
  .options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    justify-content: center;
    width: 100%;
  }

  button {
    --tile-scale: 0.8;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 6rem;
    min-height: 3.5rem;
    padding: 0.7rem;
    border: 2px solid var(--line);
    border-radius: 0.75rem;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  button:hover:not([aria-disabled='true']) {
    border-color: var(--accent);
  }

  .tiles {
    --tile-scale: 1;
    display: inline-flex;
    flex-wrap: wrap;
    gap: 2px;
  }

  .right {
    border-color: var(--success);
  }

  .wrong {
    border-color: var(--danger);
  }

  .rest {
    opacity: 0.5;
  }

  .sign,
  .badge {
    font-size: 1.3rem;
    font-weight: 800;
  }

  .badge {
    position: absolute;
    top: -0.85rem;
    right: -0.5rem;
    display: grid;
    place-items: center;
    width: 1.8rem;
    height: 1.8rem;
    border-radius: 999px;
    background: var(--surface);
  }

  .right :is(.sign, .badge) {
    color: var(--success);
  }

  .wrong :is(.sign, .badge) {
    color: var(--danger);
  }

  .reasons {
    --tile-scale: 0.8;
    display: grid;
    gap: 0.6rem;
    width: 100%;
    max-width: 38rem;
    min-height: 3.5rem;
  }

  .reason {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 0.75rem;
    padding: 0.7rem 0.9rem;
    border-left-style: solid;
    border-left-width: 4px;
    border-radius: 0.5rem;
    background: var(--surface);
  }

  .reason .sign {
    line-height: 1.2;
  }

  .reason strong {
    display: block;
  }

  p {
    margin: 0;
  }
</style>
