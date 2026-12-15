<script lang="ts">
  import { route } from '../../app/router.svelte';
  import { entryFor } from '../../content/dictionary';
  import EntryList from './EntryList.svelte';
  import EntryPage from './EntryPage.svelte';

  const entry = $derived(route.path[0] ? entryFor(route.path[0]) : undefined);
</script>

{#if entry}
  <EntryPage {entry} />
{:else}
  <EntryList />
{/if}
