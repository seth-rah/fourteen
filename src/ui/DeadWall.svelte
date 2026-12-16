<script lang="ts">
  import { t } from '../app/language.svelte';
  import { ui } from '../content/ui';
  import { typeOf, type TileCode, type TileType } from '../engine/tiles';
  import { INDICATORS } from '../engine/wall';
  import Tile from './Tile.svelte';

  interface Props {
    /** The open dora indicators; the rest lie face down. */
    indicators: TileCode[];
    /** How many of the four replacement tiles are gone. */
    replacementsTaken?: number;
    /** Names the three parts. */
    captions?: boolean;
    /** Points out every open tile of this type. */
    pointedType?: TileType | null;
  }

  let { indicators, replacementsTaken = 0, captions = false, pointedType = null }: Props = $props();

  /** Replacement tiles are drawn stack by stack, the upper one first. */
  const ROWS = [
    { replacements: [0, 2], holdsIndicators: true },
    { replacements: [1, 3], holdsIndicators: false },
  ];
</script>

{#snippet faceDown()}
  <span class="place" aria-hidden="true"><Tile tile="1z" faceDown /></span>
{/snippet}

<div class="wall" role="group" aria-label={t(ui.deadWall)}>
  {#if captions}<span class="caption">{t(ui.doraIndicators)}</span>{/if}
  {#each ROWS as { replacements, holdsIndicators }, row (row)}
    {#each replacements as order (order)}
      {#if order < replacementsTaken}
        <span class="place taken"></span>
      {:else}
        {@render faceDown()}
      {/if}
    {/each}
    {#each { length: INDICATORS } as _, index (index)}
      {@const indicator = holdsIndicators ? indicators[index] : undefined}
      {#if indicator}
        <span class="place open">
          <Tile
            tile={indicator}
            state={typeOf(indicator) === pointedType ? 'highlight' : 'normal'}
          />
        </span>
      {:else}
        {@render faceDown()}
      {/if}
    {/each}
  {/each}
  {#if captions}
    <span class="caption replacements">{t(ui.replacementTiles)}</span>
    <span class="caption">{t(ui.uraDora)}</span>
  {/if}
</div>

<style>
  .wall {
    --size: var(--tile-width, var(--hand-tile));
    display: inline-grid;
    grid-template-columns: repeat(7, var(--size));
    gap: 1px;
  }

  .place {
    display: grid;
    width: var(--size);
    height: calc(var(--size) * 1.36);
  }

  .taken {
    border: 1px dashed var(--muted);
    border-radius: 0.2rem;
  }

  .open {
    animation: turn-over 450ms ease-out;
  }

  @keyframes turn-over {
    from {
      transform: rotateY(90deg);
    }
  }

  .caption {
    grid-column: 3 / -1;
    font-size: 0.9rem;
    font-weight: 600;
    text-align: center;
  }

  .replacements {
    grid-column: 1 / 3;
    line-height: 1.2;
  }
</style>
