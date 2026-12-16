<script lang="ts">
  import { parseTiles } from '../../../engine/tiles';
  import type { BlocksScreen } from '../../../tracks/types';
  import BlockExercise from '../../../ui/BlockExercise.svelte';

  let { screen, onsolved }: { screen: BlocksScreen; onsolved: () => void } = $props();
</script>

<BlockExercise tiles={parseTiles(screen.tiles)} onsolved={() => onsolved()} />
