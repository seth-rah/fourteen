<script lang="ts">
  import { settings } from '../../app/store.svelte';
  import { wideScreen } from '../../app/wideScreen';
  import { dictionary, entryFor, type DictionaryEntry } from '../../content/dictionary';
  import { isTermId, type TermId } from '../../content/terms';
  import EntryList from './EntryList.svelte';
  import EntryPage from './EntryPage.svelte';
  import { filters, matchesFilters, reading } from './filters.svelte';
  import { searchEntries } from './search';

  interface Props {
    path: string[];
    /** Called when the page itself has to move on to another entry. */
    onopen: (id: TermId) => void;
    /** Whether entries offer to leave for another part of the app. */
    showsTryIt?: boolean;
  }

  let { path, onopen, showsTryIt = true }: Props = $props();

  const results = $derived(
    searchEntries(filters.query, settings.language).filter(({ entry }) => matchesFilters(entry)),
  );
  const firstInList = $derived(results[0]?.title ?? dictionary.find(matchesFilters)?.id);

  const matches = (id: TermId): boolean => {
    const entry = entryFor(id);
    return entry !== undefined && matchesFilters(entry);
  };

  const requestedId = $derived(path[0] && isTermId(path[0]) && entryFor(path[0]) ? path[0] : null);
  const readBefore = $derived(reading.last && matches(reading.last) ? reading.last : null);
  const shownId = $derived(
    requestedId ?? (wideScreen.current ? (readBefore ?? firstInList ?? reading.last) : null),
  );
  const shown = $derived(shownId ? entryFor(shownId) : undefined);

  let readOnThisVisit = $state.raw<DictionaryEntry>();

  $effect(() => {
    if (!shownId) return;
    reading.last = shownId;
    readOnThisVisit = shown;
  });

  function leaveFilteredOutEntry() {
    if (requestedId && !matches(requestedId) && firstInList) onopen(firstInList);
  }
</script>

<div class:panes={wideScreen.current}>
  {#if wideScreen.current || !shown}
    <EntryList
      {results}
      current={shown}
      startAt={shown ?? readOnThisVisit}
      onfilter={leaveFilteredOutEntry}
    />
  {/if}
  {#key shownId}
    {#if shown && shownId}
      <div class="entry"><EntryPage entry={shown} openedTopic={shownId} {showsTryIt} /></div>
    {/if}
  {/key}
</div>

<style>
  .panes {
    display: grid;
    grid-template-columns: 23rem minmax(0, 1fr);
    gap: 2rem;
    height: 100%;
  }

  .panes .entry {
    overflow: auto;
    overscroll-behavior: contain;
    padding: 0.5rem 0.5rem 2rem;
  }
</style>
