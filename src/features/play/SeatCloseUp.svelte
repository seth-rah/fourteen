<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import type { Seat } from '../../engine/state';
  import type { PlayerView } from '../../engine/view';
  import CloseUp from './CloseUp.svelte';
  import OpenMeld from './OpenMeld.svelte';
  import River from './River.svelte';
  import { positionNames, positionOf } from '../../content/positions';

  let { view, seat, onclose }: { view: PlayerView; seat: Seat; onclose: () => void } = $props();

  const player = $derived(view.players[seat]!);
  const name = $derived(t(positionNames[positionOf(seat, view.seat, view.playerCount)]));
</script>

<CloseUp label={name} {onclose}>
  <River tiles={player.river} label={t(ui.discardsOf, { name })} offeredId={null} />
  {#if player.melds.length > 0}
    <div>
      {#each player.melds as meld, index (index)}
        <OpenMeld {meld} owner={seat} players={view.playerCount} />
      {/each}
    </div>
  {/if}
</CloseUp>

<style>
  div {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }
</style>
