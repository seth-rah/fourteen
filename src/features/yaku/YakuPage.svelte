<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { ui } from '../../content/ui';
  import { yakuEntries, type YakuTab } from '../../content/yaku';
  import RichText from '../../ui/RichText.svelte';
  import Tabs from '../../ui/Tabs.svelte';
  import YakuCard from './YakuCard.svelte';

  let { path }: { path: string[] } = $props();

  const tabs: { id: YakuTab; label: string }[] = $derived([
    { id: '1', label: '1 Han' },
    { id: '2', label: '2 Han' },
    { id: '3-6', label: '3–6 Han' },
    { id: 'yakuman', label: 'Yakuman' },
    { id: 'double-yakuman', label: 'Double Yakuman' },
    { id: 'bonus', label: `1 Han (${t(ui.noYakuTab)})` },
    { id: 'ryuukyoku', label: 'Ryuukyoku' },
  ]);
  const current = $derived(tabs.find(({ id }) => id === path[0])?.id ?? '1');
  const entries = $derived(yakuEntries.filter(({ tab }) => tab === current));
</script>

<h1>{t(ui.yaku)}</h1>
<p><RichText text={ui.yakuIntro} /></p>
<Tabs
  label={t(ui.yaku)}
  tabs={tabs.map(({ id, label }) => ({ href: linkTo('yaku', id), label, current: id === current }))}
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
