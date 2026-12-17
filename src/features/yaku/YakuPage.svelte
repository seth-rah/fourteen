<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { ui, yakuTabs } from '../../content/ui';
  import { yakuEntries, type YakuTab } from '../../content/yaku';
  import RichText from '../../ui/RichText.svelte';
  import Tabs from '../../ui/Tabs.svelte';
  import YakuCard from './YakuCard.svelte';

  let { path }: { path: string[] } = $props();

  const TABS = Object.keys(yakuTabs) as YakuTab[];
  const current = $derived(TABS.find((id) => id === path[0]) ?? TABS[0]!);
  const entries = $derived(yakuEntries.filter(({ tab }) => tab === current));
</script>

<h1>{t(ui.yaku)}</h1>
<p><RichText text={ui.yakuIntro} /></p>
<Tabs
  label={t(ui.yaku)}
  tabs={TABS.map((id) => ({
    href: linkTo('yaku', id),
    label: t(yakuTabs[id]),
    current: id === current,
  }))}
/>
{#if current === 'bonus'}<p>{t(ui.bonusIntro)}</p>{/if}

<div class="entries">
  {#each entries as entry (entry.id)}
    <YakuCard {entry} />
  {/each}
</div>

<style>
  .entries {
    display: grid;
    gap: 0.9rem;
  }
</style>
