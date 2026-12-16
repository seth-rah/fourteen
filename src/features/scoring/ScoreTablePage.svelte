<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import ScoreTable from '../../ui/ScoreTable.svelte';
</script>

<p>{t(ui.tableLines)}</p>
<p>{t(ui.tableForThree)}</p>
<ScoreTable />
