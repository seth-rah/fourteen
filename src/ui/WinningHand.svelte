<script lang="ts">
  import type { WinInput } from '../engine/score';
  import Meld from './Meld.svelte';
  import Tile from './Tile.svelte';

  let { input }: { input: WinInput } = $props();
</script>

<div class="hand">
  <span class="tiles">
    {#each input.concealed as tile, index (index)}<Tile {tile} />{/each}
  </span>
  <span class="win">
    <Tile tile={input.winTile} state="highlight" />
    <span class="mark">{input.by === 'ron' ? 'Ron' : 'Tsumo'}</span>
  </span>
  {#each input.melds as meld, index (index)}
    <span class="called">
      <Meld
        tiles={meld.tiles}
        calledIndex={meld.kind === 'ankan' ? undefined : meld.calledIndex}
        concealedQuad={meld.kind === 'ankan'}
      />
    </span>
  {/each}
  {#if input.kita}
    <span class="tiles called">
      {#each { length: input.kita } as _, index (index)}<Tile tile="4z" />{/each}
    </span>
  {/if}
</div>

<style>
  .hand {
    display: flex;
    flex-wrap: wrap;
    gap: 1.2rem 0.7rem;
    align-items: flex-end;
    padding-bottom: 1.1rem;
  }

  .tiles {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 1px;
  }

  .called {
    --tile-scale: 0.8;
  }

  .win {
    position: relative;
    display: inline-flex;
  }

  .mark {
    position: absolute;
    top: 100%;
    left: 50%;
    translate: -50% 5px;
    color: var(--link);
    font-size: 0.7rem;
    font-weight: 800;
    line-height: 1;
  }
</style>
