<script lang="ts">
  import { entryFor } from '../../content/dictionary';
  import EntryList from './EntryList.svelte';
  import EntryPage from './EntryPage.svelte';

  interface Props {
    path: string[];
    /** Whether entries offer to leave for another part of the app. */
    showsTryIt?: boolean;
  }

  let { path, showsTryIt = true }: Props = $props();

  const entry = $derived(path[0] ? entryFor(path[0]) : undefined);
</script>

{#if entry}
  <EntryPage {entry} openedTopic={path[0]} {showsTryIt} />
{:else}
  <EntryList />
{/if}
