<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { itemNames, type ItemId } from './items';
  import { spriteUrl } from './sprites';

  let { item, decorative = false }: { item: ItemId; decorative?: boolean } = $props();
</script>

<img src={spriteUrl(item)} alt={decorative ? '' : t(itemNames[item])} draggable="false" />

<style>
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    image-rendering: pixelated;
  }
</style>
