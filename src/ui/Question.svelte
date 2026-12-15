<script lang="ts">
  import { t } from '../app/language.svelte';
  import type { Option } from '../content/question';
  import type { Text } from '../content/types';
  import { ui } from '../content/ui';
  import { parseTiles } from '../engine/tiles';
  import RichText from './RichText.svelte';
  import Tile from './Tile.svelte';

  interface Props {
    options: Option[];
    correct: number;
    why: Text;
    marks?: boolean;
    onanswer: (isRight: boolean) => void;
  }

  let { options, correct, why, marks, onanswer }: Props = $props();

  let chosen = $state<number | null>(null);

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
        {t(option.label)}
      {/if}
      {#if verdictOf(index) === 'right'}<span class="sign" aria-hidden="true">✓</span>{/if}
      {#if verdictOf(index) === 'wrong'}<span class="sign" aria-hidden="true">✗</span>{/if}
    </button>
  {/each}
</div>
<div class="why" role="status">
  {#if chosen !== null}
    <strong>{t(chosen === correct ? ui.right : ui.wrong)}</strong>
    <RichText text={why} />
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
    display: inline-flex;
    gap: 0.6rem;
    align-items: center;
    justify-content: center;
    min-width: 6rem;
    min-height: 3.5rem;
    padding: 0.7rem 1rem;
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

  .sign {
    font-size: 1.3rem;
    font-weight: 800;
  }

  .right .sign {
    color: var(--success);
  }

  .wrong .sign {
    color: var(--danger);
  }

  .why {
    min-height: 3.5rem;
    text-align: center;
  }
</style>
