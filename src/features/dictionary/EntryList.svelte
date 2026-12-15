<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { settings } from '../../app/store.svelte';
  import type { Category } from '../../content/dictionary';
  import { terms } from '../../content/terms';
  import type { Level } from '../../content/types';
  import { levelNames, ui } from '../../content/ui';
  import Choice from '../../ui/Choice.svelte';
  import LevelTag from '../../ui/LevelTag.svelte';
  import TermName from '../../ui/TermName.svelte';
  import { filters } from './filters.svelte';
  import { searchEntries } from './search';

  const categories: { value: Category | 'all'; label: string }[] = $derived([
    { value: 'all', label: t(ui.all) },
    { value: 'faq', label: 'FAQ' },
    { value: 'tiles', label: t(ui.tiles) },
    { value: 'match', label: t(ui.match) },
    { value: 'scoring', label: t(ui.scoring) },
    { value: 'other', label: t(ui.other) },
    { value: 'yaku', label: 'Yaku' },
  ]);
  const levels: Level[] = ['essential', 'useful', 'advanced', 'niche'];

  const results = $derived(
    searchEntries(filters.query, settings.language).filter(
      ({ entry }) =>
        (filters.category === 'all' || entry.categories.includes(filters.category)) &&
        (filters.level === 'all' || entry.level === filters.level),
    ),
  );
</script>

<h1>{t(ui.dictionary)}</h1>

<div class="filters">
  <label class="search">
    <span class="visually-hidden">{t(ui.search)}</span>
    <input
      type="search"
      placeholder={t(ui.search)}
      autocomplete="off"
      spellcheck="false"
      bind:value={filters.query}
    />
  </label>
  <Choice label={t(ui.category)} hideLabel options={categories} bind:value={filters.category} />
  <label>
    {t(ui.level)}
    <select bind:value={filters.level}>
      <option value="all">{t(ui.all)}</option>
      {#each levels as level (level)}<option value={level}>{t(levelNames[level])}</option>{/each}
    </select>
  </label>
</div>

<ul aria-label={t(ui.results)}>
  {#each results as { entry, title } (entry.id)}
    <li>
      <a href={linkTo('dictionary', title)}>
        <span><TermName term={terms[title]} /></span>
        <LevelTag level={entry.level} />
      </a>
    </li>
  {:else}
    <li class="empty">{t(ui.noResults)}</li>
  {/each}
</ul>

<style>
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

  .empty {
    padding-block: 1rem;
    color: var(--muted);
  }
</style>
