<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { copiesOnTable, unseenTiles } from '../../ai/analysis';
  import { tileName } from '../../content/tileNames';
  import { ui } from '../../content/ui';
  import type { TileType } from '../../engine/tiles';
  import type { PlayerView } from '../../engine/view';
  import Tile from '../../ui/Tile.svelte';

  let { view, type }: { view: PlayerView; type: TileType } = $props();
</script>

<p role="status" aria-label={t(ui.whereIs, { tile: t(tileName(type)) })}>
  <Tile tile={type} />
  {t(ui.copiesSeen, { n: copiesOnTable(view, type), left: unseenTiles(view).get(type) ?? 0 })}
</p>

<style>
  p {
    --tile-scale: 0.8;

    display: flex;
    gap: 0.5rem;
    align-items: center;
    margin: 0;
    padding: 0.3rem 0.5rem;
    border-radius: 0.5rem;
    background: var(--surface);
    font-size: 0.9rem;
    line-height: 1.3;
  }
</style>
