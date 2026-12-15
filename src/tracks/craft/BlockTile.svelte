<script lang="ts">
  import { rankOf, typeOf, type TileCode } from '../../engine/tiles';
  import { materialOf } from './blockSkin';
  import Sprite from './Sprite.svelte';
  import { spriteUrl } from './sprites';

  let { tile }: { tile: TileCode } = $props();

  const item = $derived(materialOf(tile));
  const isColumn = $derived(typeOf(tile).charAt(1) !== 'z');
  const height = $derived(rankOf(typeOf(tile)));
</script>

{#if isColumn}
  <span class="column">
    {#each { length: height } as _, level (level)}
      <span class="block" style:background-image="url('{spriteUrl(item)}')"></span>
    {/each}
    <span class="count">{height}</span>
  </span>
{:else}
  <span class="item"><Sprite {item} decorative /></span>
{/if}

<style>
  .column {
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
    height: 100%;
    container-type: size;
  }

  .block {
    width: 84cqw;
    height: 9.2cqh;
    flex: none;
    border: 1px solid rgb(0 0 0 / 0.55);
    background-size: 160% auto;
    image-rendering: pixelated;
  }

  .count {
    color: var(--text);
    font-size: clamp(0.6rem, 34cqw, 0.95rem);
    font-weight: 800;
    line-height: 1.1;
  }

  .item {
    display: grid;
    padding: 4%;
  }
</style>
