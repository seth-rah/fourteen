<script lang="ts">
  import { t } from '../app/language.svelte';
  import { ui } from '../content/ui';
  import { doraFor, type PlayerCount, type TileCode } from '../engine/tiles';
  import Tile from './Tile.svelte';

  interface Props {
    indicator: TileCode;
    players: PlayerCount;
    /** Points out the dora because it was counted. */
    isCounted?: boolean;
  }

  let { indicator, players, isCounted = false }: Props = $props();
</script>

<span class="pointer">
  <Tile tile={indicator} />
  <span aria-hidden="true">→</span>
  <span class="visually-hidden">{t(ui.pointsAt)}</span>
  <Tile tile={doraFor(indicator, players)} state={isCounted ? 'highlight' : 'normal'} />
</span>

<style>
  .pointer {
    display: inline-flex;
    gap: 0.4rem;
    align-items: center;
  }
</style>
