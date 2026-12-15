<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import Choice from '../../ui/Choice.svelte';
  import ScoreTable from '../../ui/ScoreTable.svelte';

  let seat = $state<'non-dealer' | 'dealer'>('non-dealer');
  let by = $state<'ron' | 'tsumo'>('ron');
  let players = $state<'4' | '3'>('4');

  const winner = $derived({
    by,
    dealer: seat === 'dealer',
    players: players === '3' ? (3 as const) : (4 as const),
  });
  const hint = $derived(
    by === 'ron' ? ui.paysRon : seat === 'dealer' ? ui.tableTsumoDealer : ui.tableTsumo,
  );
</script>

<div class="switches">
  <Choice
    label={t(ui.winner)}
    bind:value={seat}
    options={[
      { value: 'non-dealer', label: 'Non-Dealer' },
      { value: 'dealer', label: 'Dealer' },
    ]}
  />
  <Choice
    label={t(ui.winBy)}
    bind:value={by}
    options={[
      { value: 'ron', label: 'Ron' },
      { value: 'tsumo', label: 'Tsumo' },
    ]}
  />
  <Choice
    label={t(ui.players)}
    bind:value={players}
    options={[
      { value: '4', label: '4' },
      { value: '3', label: '3' },
    ]}
  />
</div>
<p>{t(hint)}</p>
<ScoreTable {winner} />

<style>
  .switches {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2rem;
  }
</style>
