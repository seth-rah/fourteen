<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { scoringPages } from '../../content/scoringPages';
  import { ui } from '../../content/ui';
  import RichText from '../../ui/RichText.svelte';
  import Tabs from '../../ui/Tabs.svelte';
  import ScoreTablePage from './ScoreTablePage.svelte';

  let { path }: { path: string[] } = $props();

  const TABLE = 'table';
  const current = $derived(
    scoringPages.find(({ id }) => id === path[0]) ??
      (path[0] === TABLE ? undefined : scoringPages[0]),
  );
  const tabs = $derived([
    ...scoringPages.map(({ id, title }) => ({ id, label: t(title) })),
    { id: TABLE, label: t(ui.scoreTable) },
  ]);
</script>

<h1>{t(ui.scoring)}</h1>
<Tabs
  label={t(ui.scoring)}
  tabs={tabs.map(({ id, label }) => ({
    href: linkTo('scoring', id),
    label,
    current: id === (current?.id ?? TABLE),
  }))}
/>

{#if current}
  <p class="intro"><RichText text={current.intro} /></p>
  <dl>
    {#each current.facts as fact (fact.label.en)}
      <div>
        <dt><RichText text={fact.label} /></dt>
        <dd>{t(fact.value)}</dd>
      </div>
    {/each}
  </dl>
  {#if current.outro}<p><RichText text={current.outro} /></p>{/if}
{:else}
  <ScoreTablePage />
{/if}

<style>
  .intro {
    font-size: 1.15rem;
  }

  dl {
    display: grid;
    margin: 0;
    border-top: 1px solid var(--line);
  }

  dl div {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    padding: 0.6rem 0.25rem;
    border-bottom: 1px solid var(--line);
  }

  dd {
    margin: 0;
    font-weight: 700;
    text-align: right;
    white-space: nowrap;
  }
</style>
