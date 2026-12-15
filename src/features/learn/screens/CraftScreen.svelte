<script lang="ts">
  import { untrack } from 'svelte';
  import { t } from '../../../app/language.svelte';
  import CraftingTable from '../../../tracks/craft/CraftingTable.svelte';
  import { itemNames } from '../../../tracks/craft/items';
  import Sprite from '../../../tracks/craft/Sprite.svelte';
  import type { CraftScreen } from '../../../tracks/types';
  import TileRows from '../../../ui/TileRows.svelte';

  let { screen, onsolved }: { screen: CraftScreen; onsolved: () => void } = $props();

  const LOOK_AT_COLUMNS = 1600;

  let bag = $state(untrack(() => ({ ...screen.bag })));
  let isCrafted = $state(false);

  function finish() {
    isCrafted = true;
    setTimeout(onsolved, LOOK_AT_COLUMNS);
  }
</script>

{#if isCrafted}
  <p role="status">
    <span><Sprite item={screen.recipe} decorative /></span>{t(itemNames[screen.recipe])} ✓
  </p>
  <TileRows rows={[screen.becomes]} />
{:else}
  <CraftingTable bind:bag wanted={[screen.recipe]} oncraft={finish} />
{/if}

<style>
  p {
    display: flex;
    gap: 0.6rem;
    align-items: center;
    margin: 0;
    font-weight: 700;
  }

  span {
    width: 3rem;
    height: 3rem;
  }
</style>
