<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import Choice from '../../ui/Choice.svelte';
  import ScoreTable from '../../ui/ScoreTable.svelte';

  let players = $state<'4' | '3'>('4');
</script>

<Choice
  label={t(ui.players)}
  bind:value={players}
  options={[
    { value: '4', label: '4' },
    { value: '3', label: '3' },
  ]}
/>
<p>{t(ui.tableLines)}</p>
<ScoreTable players={players === '3' ? 3 : 4} />
