<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../../../app/language.svelte';
  import { parseTiles } from '../../../engine/tiles';
  import BlockStack from '../../../tracks/craft/BlockStack.svelte';
  import CraftingTable from '../../../tracks/craft/CraftingTable.svelte';
  import FlipCard from '../../../tracks/craft/FlipCard.svelte';
  import { itemNames } from '../../../tracks/craft/items';
  import Sprite from '../../../tracks/craft/Sprite.svelte';
  import type { CraftScreen } from '../../../tracks/types';

  let { screen, onsolved }: { screen: CraftScreen; onsolved: () => void } = $props();

  const LOOK_AT_COLUMNS = 1600;
  const FLIP_GAP = 350;

  let bag = $state(untrack(() => ({ ...screen.bag })));
  let isCrafted = $state(false);
  let isFlipped = $state(false);

  $effect(() => {
    if (!isCrafted) return;
    const timer = setTimeout(() => {
      isFlipped = true;
      onsolved();
    }, LOOK_AT_COLUMNS);
    return () => clearTimeout(timer);
  });
</script>

{#if isCrafted}
  <p class="product">
    <span class="icon"><Sprite item={screen.recipe} decorative /></span>
    {t(itemNames[screen.recipe])} ✓
  </p>
  <div class="cards">
    {#each parseTiles(screen.becomes) as tile, index (index)}
      <FlipCard {tile} {isFlipped} delay={index * FLIP_GAP}>
        {#snippet front()}<BlockStack {tile} />{/snippet}
      </FlipCard>
    {/each}
  </div>
  <p class="why" role="status">{isFlipped ? t(screen.why) : ''}</p>
{:else}
  <CraftingTable bind:bag wanted={[screen.recipe]} oncraft={() => (isCrafted = true)} />
{/if}

<style>
  p {
    margin: 0;
  }

  .product {
    display: flex;
    gap: 0.6rem;
    align-items: center;
    font-weight: 700;
  }

  .icon {
    width: 3rem;
    height: 3rem;
  }

  .cards {
    --tile-width: clamp(4rem, 20vw, 5.5rem);
    display: flex;
    gap: 0.75rem;
  }

  .why {
    min-height: 3rem;
    text-align: center;
    text-wrap: balance;
  }
</style>
