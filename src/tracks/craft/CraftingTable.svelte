<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { itemNames, type Bag, type ItemId } from './items';
  import {
    closestRecipe,
    GRID_SIZE,
    isWrongWood,
    matchRecipe,
    recipes,
    type Grid,
    type RecipeId,
  } from './recipes';
  import Sprite from './Sprite.svelte';
  import { craftTexts } from './texts';

  interface Props {
    bag: Bag;
    /** Recipes that still count here. */
    wanted: RecipeId[];
    oncraft: (recipe: RecipeId) => void;
  }

  let { bag = $bindable(), wanted, oncraft }: Props = $props();

  const emptyGrid = (): Grid => Array<null>(GRID_SIZE * GRID_SIZE).fill(null);

  let grid = $state<Grid>(emptyGrid());
  let held = $state<ItemId | null>(null);
  let problem = $state<RecipeId | 'wrong-wood' | null>(null);

  const placed = (item: ItemId) => grid.filter((cell) => cell === item).length;
  const left = (item: ItemId) => (bag[item] ?? 0) - placed(item);
  const items = $derived((Object.keys(bag) as ItemId[]).filter((item) => (bag[item] ?? 0) > 0));
  const product = $derived(matchRecipe(grid, wanted));

  function touchCell(index: number) {
    problem = null;
    const isFilled = grid[index] !== null;
    if (isFilled) grid[index] = null;
    else if (held && left(held) > 0) grid[index] = held;
  }

  function craft() {
    if (!product) {
      problem = isWrongWood(grid, wanted) ? 'wrong-wood' : closestRecipe(grid, wanted);
      return;
    }
    const used = grid.filter((item) => item !== null);
    for (const item of used) bag[item] = bag[item]! - 1;
    const crafted = product;
    for (const [item, count] of Object.entries(recipes[crafted].gives ?? {}) as [ItemId, number][])
      bag[item] = (bag[item] ?? 0) + count;
    grid = emptyGrid();
    held = null;
    oncraft(crafted);
  }

  const cellLabel = (index: number) => {
    const position = t(craftTexts.cell, {
      row: Math.floor(index / GRID_SIZE) + 1,
      column: (index % GRID_SIZE) + 1,
    });
    const item = grid[index];
    return `${position}: ${t(item ? itemNames[item] : craftTexts.empty)}`;
  };
</script>

<div class="table">
  <div class="bench">
    <div class="grid" role="group" aria-label={t(craftTexts.grid)}>
      {#each grid as item, index (index)}
        <button
          type="button"
          class="slot"
          aria-label={cellLabel(index)}
          onclick={() => touchCell(index)}
        >
          {#if item}<Sprite {item} decorative />{/if}
        </button>
      {/each}
    </div>
    <span class="arrow" aria-hidden="true">➜</span>
    <button type="button" class="slot product" class:ready={product} onclick={craft}>
      {#if product}<span class="icon"><Sprite item={product} decorative /></span>{/if}
      <span class="label">{t(craftTexts.craft)}</span>
    </button>
  </div>

  <p role="status">
    {#if problem === 'wrong-wood'}
      {t(craftTexts.wrongWood)}
    {:else if problem}
      {t(craftTexts.nothing)} {t(recipes[problem].hint)}
    {:else}
      {t(craftTexts.pickItem)}
    {/if}
  </p>

  <div class="inventory" role="group" aria-label={t(craftTexts.inventory)}>
    {#each items as item (item)}
      <button
        type="button"
        class="slot"
        class:held={held === item}
        class:used-up={left(item) === 0}
        aria-pressed={held === item}
        aria-label="{t(itemNames[item])} × {left(item)}"
        onclick={() => (held = item)}
      >
        <Sprite {item} decorative />
        <span class="count" aria-hidden="true">{left(item)}</span>
      </button>
    {/each}
  </div>
</div>

<style>
  .table {
    /* Leaves room for the arrow and the product next to three slots on the narrowest phones. */
    --slot: min(4.25rem, calc((100vw - 11.25rem) / 3));
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
    justify-items: center;
  }

  .bench {
    display: flex;
    gap: 0.75rem;
    align-items: center;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, auto);
    gap: 4px;
  }

  .slot {
    position: relative;
    width: var(--slot);
    height: var(--slot);
    padding: 0.5rem;
    border: 3px solid;
    border-color: #14201c #3f564f #3f564f #14201c;
    background: #263631;
    cursor: pointer;
  }

  .slot:hover {
    background: #30443d;
  }

  .arrow {
    color: var(--muted);
    font-size: 1.6rem;
  }

  .product {
    display: grid;
    gap: 0.2rem;
    place-items: center;
    width: 5.5rem;
    height: 5.5rem;
    padding: 0.35rem;
    color: #f4f1e6;
    font: inherit;
    font-size: 0.85rem;
  }

  .icon {
    width: 2.8rem;
    height: 2.8rem;
  }

  .ready {
    border-color: var(--accent);
  }

  .inventory {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    justify-content: center;
  }

  .held {
    border-color: var(--accent);
  }

  .used-up {
    opacity: 0.35;
  }

  .count {
    position: absolute;
    right: 0.25rem;
    bottom: 0.1rem;
    color: #fff;
    font-weight: 800;
    text-shadow: 0 1px 2px #000;
  }

  p {
    max-width: 30rem;
    min-height: 3rem;
    margin: 0;
    text-align: center;
    text-wrap: balance;
  }
</style>
