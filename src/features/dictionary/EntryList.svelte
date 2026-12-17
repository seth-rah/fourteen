<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import type { Category, DictionaryEntry } from '../../content/dictionary';
  import { terms } from '../../content/terms';
  import type { Level } from '../../content/types';
  import { levelNames, ui } from '../../content/ui';
  import Choice from '../../ui/Choice.svelte';
  import LevelTag from '../../ui/LevelTag.svelte';
  import TermName from '../../ui/TermName.svelte';
  import { filters } from './filters.svelte';
  import type { SearchResult } from './search';

  interface Props {
    results: SearchResult[];
    /** The entry that is open next to the list. */
    current?: DictionaryEntry;
    /** The entry whose row is in view when the list appears. */
    startAt?: DictionaryEntry;
    /** Called after another category or level was chosen. */
    onfilter: () => void;
  }

  let { results, current, startAt, onfilter }: Props = $props();

  const categories: { value: Category | 'all'; label: string }[] = $derived([
    { value: 'all', label: t(ui.all) },
    { value: 'faq', label: t(ui.faq) },
    { value: 'tiles', label: t(ui.tiles) },
    { value: 'match', label: t(ui.match) },
    { value: 'scoring', label: t(ui.scoring) },
    { value: 'other', label: t(ui.other) },
    { value: 'yaku', label: t(ui.yakuCategory) },
  ]);
  const levels: Level[] = ['essential', 'useful', 'advanced', 'niche'];

  let list: HTMLUListElement;

  function bringIntoView(entry: DictionaryEntry | undefined) {
    const row = list.children[results.findIndex((result) => result.entry === entry)];
    row?.scrollIntoView?.({ block: 'nearest' });
  }

  onMount(() => bringIntoView(startAt));

  async function filterBy(chosen: Partial<typeof filters>) {
    Object.assign(filters, chosen);
    onfilter();
    await tick();
    bringIntoView(current);
  }
</script>

<section class:pane={current}>
  <svelte:element this={current ? 'h2' : 'h1'} class="title">{t(ui.dictionary)}</svelte:element>

  <div class="filters">
    <label class="search">
      <span class="visually-hidden">{t(ui.search)}</span>
      <input
        type="search"
        placeholder={t(ui.search)}
        autocomplete="off"
        spellcheck="false"
        bind:value={filters.query}
        oninput={() => (list.scrollTop = 0)}
      />
    </label>
    <Choice
      label={t(ui.category)}
      hideLabel
      options={categories}
      bind:value={() => filters.category, (category) => filterBy({ category })}
    />
    <label>
      {t(ui.level)}
      <select bind:value={() => filters.level, (level) => filterBy({ level })}>
        <option value="all">{t(ui.all)}</option>
        {#each levels as level (level)}<option value={level}>{t(levelNames[level])}</option>{/each}
      </select>
    </label>
  </div>

  <ul aria-label={t(ui.results)} bind:this={list}>
    {#each results as { entry, title } (entry.id)}
      <li>
        <a href={linkTo('dictionary', title)} aria-current={entry === current ? 'page' : undefined}>
          <span><TermName term={terms[title]} /></span>
          <LevelTag level={entry.level} />
        </a>
      </li>
    {:else}
      <li class="empty">{t(ui.noResults)}</li>
    {/each}
  </ul>
</section>

<style>
  .title {
    font-size: 2em;
  }

  .pane {
    display: grid;
    grid-template-rows: auto auto minmax(0, 1fr);
    min-height: 0;
    padding-top: 0.5rem;
  }

  .pane .title {
    margin: 0 0 0.75rem;
    font-size: 1.4rem;
  }

  .pane ul {
    overflow: auto;
    overscroll-behavior: contain;
    border-top: 1px solid var(--line);
  }

  .pane a {
    padding-inline: 0.75rem;
    outline-offset: -3px;
  }

  .filters {
    display: grid;
    gap: 0.75rem;
    justify-items: start;
    margin-bottom: 1rem;
  }

  .search {
    width: 100%;
  }

  input,
  select {
    min-height: 2.75rem;
    padding-inline: 0.9rem;
    border: 1px solid var(--line);
    border-radius: 0.6rem;
    background: var(--surface);
    color: var(--text);
    font: inherit;
  }

  input {
    width: 100%;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    align-items: center;
    justify-content: space-between;
    padding: 0.7rem 0.25rem;
    border-bottom: 1px solid var(--line);
    color: var(--text);
    text-decoration: none;
  }

  a:hover {
    background: var(--surface);
  }

  a[aria-current] {
    border-bottom-color: var(--accent);
    background: var(--surface);
    box-shadow: inset 0.3rem 0 var(--accent);
  }

  .empty {
    padding-block: 1rem;
    color: var(--muted);
  }
</style>
