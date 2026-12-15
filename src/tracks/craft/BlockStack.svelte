<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { rankOf, typeOf, type TileCode } from '../../engine/tiles';
  import { blockSkin, materialOf } from './blockSkin';
  import Sprite from './Sprite.svelte';

  /** A number tile, drawn as that many blocks on top of each other. */
  let { tile }: { tile: TileCode } = $props();

  const height = $derived(rankOf(typeOf(tile)));
</script>

<span class="stack" role="img" aria-label={t(blockSkin.nameOf(tile))}>
  {#each { length: height } as _, level (level)}
    <span class="block" style:--level={level}><Sprite item={materialOf(tile)} decorative /></span>
  {/each}
  <span class="count">{height}</span>
</span>

<style>
  .stack {
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
    width: 100%;
    height: 100%;
    container-type: size;
  }

  .block {
    width: 26cqh;
    height: 26cqh;
    border: 1px solid rgb(0 0 0 / 0.55);
    animation: drop 350ms ease-in calc(var(--level) * 200ms) backwards;
  }

  @keyframes drop {
    from {
      opacity: 0;
      transform: translateY(-3rem);
    }
  }

  .count {
    font-size: 16cqh;
    font-weight: 800;
    line-height: 1.2;
  }
</style>
