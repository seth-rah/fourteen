<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import type { WinInput } from '../../engine/score';
  import { windNames } from '../../content/tileNames';
  import Tile from '../../ui/Tile.svelte';
  import WinningHand from '../../ui/WinningHand.svelte';

  let { input }: { input: WinInput } = $props();

  const facts = $derived(
    [
      input.by === 'ron' ? 'Ron' : 'Tsumo',
      input.riichi === 'double' ? 'Double Riichi' : input.riichi === 'riichi' && 'Riichi',
      input.ippatsu && 'Ippatsu',
      input.lastTile && t(ui.lastTile),
    ].filter((fact): fact is string => Boolean(fact)),
  );
</script>

<div class="situation">
  <WinningHand {input} />
  <ul>
    {#each facts as fact (fact)}<li>{fact}</li>{/each}
    <li>{t(ui.yourWind)}: {t(windNames[input.seatWind]!)}</li>
    <li>{t(ui.roundWindLabel)}: {t(windNames[input.roundWind]!)}</li>
    {#if input.doraIndicators.length > 0}
      <li>
        {t(ui.doraIndicators)}
        {#each input.doraIndicators as tile, index (index)}<Tile {tile} />{/each}
      </li>
    {/if}
    {#if input.riichi && input.uraIndicators}
      <li>
        {t(ui.uraDora)}
        {#each input.uraIndicators as tile, index (index)}<Tile {tile} />{/each}
      </li>
    {/if}
  </ul>
</div>

<style>
  .situation > :global(.hand) {
    justify-content: center;
  }

  .situation {
    display: grid;
    gap: 0.9rem;
    justify-items: center;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    justify-content: center;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.9rem;
  }

  li {
    --tile-scale: 0.8;
    display: inline-flex;
    gap: 0.3rem;
    align-items: center;
    min-height: 2.2rem;
    padding: 0.15rem 0.7rem;
    border: 1px solid var(--line);
    border-radius: 999px;
  }
</style>
