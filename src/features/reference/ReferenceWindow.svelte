<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { wideScreen } from '../../app/wideScreen';
  import type { Text } from '../../content/types';
  import { ui } from '../../content/ui';
  import Tabs from '../../ui/Tabs.svelte';
  import { isTermOpen } from '../../ui/termCard';
  import DictionaryPage from '../dictionary/DictionaryPage.svelte';
  import ScoringPage from '../scoring/ScoringPage.svelte';
  import YakuPage from '../yaku/YakuPage.svelte';
  import type { ReferencePlace } from './reference';

  interface Props {
    place: ReferencePlace;
    backLabel: Text;
    onopen: (place: ReferencePlace) => void;
    onclose: () => void;
  }

  let { place, backLabel, onopen, onclose }: Props = $props();

  let page = $state<HTMLElement>();

  const tabs = $derived(
    (['dictionary', 'yaku', 'scoring'] as const).map((section) => ({
      href: linkTo(section),
      label: t(ui[section]),
      current: section === place.section,
    })),
  );

  /** Without focus in the window, Escape would no longer close it. */
  function startPage() {
    page?.scrollTo?.(0, 0);
    if (!page?.contains(document.activeElement)) page?.focus();
  }

  $effect(() => {
    if (place) startPage();
  });

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || isTermOpen()) return;
    event.stopPropagation();
    onclose();
  }
</script>

<div
  class="window"
  role="dialog"
  aria-modal="true"
  aria-label={t(ui.lookUp)}
  tabindex="-1"
  onkeydown={closeOnEscape}
>
  <div class="bar">
    <Tabs label={t(ui.lookUp)} {tabs} />
    <button type="button" class="button primary" onclick={onclose}>{t(backLabel)}</button>
  </div>
  {#key place.section}
    <div
      class="page"
      class:wide={place.section === 'dictionary' && wideScreen.current}
      tabindex="-1"
      bind:this={page}
    >
      {#if place.section === 'dictionary'}
        <DictionaryPage
          path={place.path}
          onopen={(id) => onopen({ section: 'dictionary', path: [id] })}
          showsTryIt={false}
        />
      {:else if place.section === 'yaku'}
        <YakuPage path={place.path} />
      {:else}
        <ScoringPage path={place.path} />
      {/if}
    </div>
  {/key}
</div>

<style>
  .window {
    position: fixed;
    inset: 0;
    z-index: 20;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    background: var(--background);
  }

  .bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    align-items: center;
    justify-content: space-between;
    padding: 0.4rem max(1rem, env(safe-area-inset-left));
    border-bottom: 1px solid var(--line);
    background: var(--surface);
  }

  .bar :global(nav) {
    margin: 0;
  }

  .page {
    overflow: auto;
    overscroll-behavior: contain;
    padding: 0.5rem max(1rem, calc((100% - var(--page-width)) / 2)) 1.5rem;
    outline: none;
  }

  .wide {
    --page-width: 74rem;
    padding-bottom: 0;
  }
</style>
