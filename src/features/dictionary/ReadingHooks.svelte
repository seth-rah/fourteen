<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { readingHooks } from '../../content/readingHooks';
  import { tileName } from '../../content/tileNames';
  import { suitOf, TILE_TYPES } from '../../engine/tiles';
  import Tile from '../../ui/Tile.svelte';

  const groups = [...Map.groupBy(TILE_TYPES, suitOf).values()];
</script>

<div class="groups">
  {#each groups as types (types[0])}
    <ul>
      {#each types as type (type)}
        <li>
          <Tile tile={type} marks={false} />
          <span><strong>{tileName(type)}</strong> {t(readingHooks[type])}</span>
        </li>
      {/each}
    </ul>
  {/each}
</div>

<style>
  .groups {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
    gap: 1.5rem;
  }

  ul {
    --tile-width: 2.6rem;
    display: grid;
    gap: 0.5rem;
    align-content: start;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    gap: 0.9rem;
    align-items: center;
  }

  strong {
    display: block;
  }
</style>
