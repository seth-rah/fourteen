<script lang="ts">
  import { t } from './app/language.svelte';
  import { linkTo, route } from './app/router.svelte';
  import { settings } from './app/store.svelte';
  import { ui } from './content/ui';
  import CreditsPage from './features/credits/CreditsPage.svelte';
  import DictionaryPage from './features/dictionary/DictionaryPage.svelte';
  import DrillsPage from './features/drills/DrillsPage.svelte';
  import Home from './features/home/Home.svelte';
  import LearnPage from './features/learn/LearnPage.svelte';
  import PlayPage from './features/play/PlayPage.svelte';
  import ScoringPage from './features/scoring/ScoringPage.svelte';
  import SettingsPage from './features/settings/SettingsPage.svelte';
  import YakuPage from './features/yaku/YakuPage.svelte';
  import Choice from './ui/Choice.svelte';

  $effect(() => {
    const root = document.documentElement;
    root.lang = settings.language;
    root.dataset.theme = settings.theme;
    root.toggleAttribute('data-reduced-motion', settings.reducedMotion);
  });
</script>

<header>
  <a class="brand" href={linkTo()} aria-label={t(ui.home)}>Fourteen</a>
  <a href={linkTo('dictionary')}>{t(ui.dictionary)}</a>
  <a class="settings" href={linkTo('settings')} aria-label={t(ui.settings)} title={t(ui.settings)}>
    ⚙
  </a>
  <Choice
    label={t(ui.language)}
    hideLabel
    bind:value={settings.language}
    options={[
      { value: 'en', label: 'EN', title: 'English' },
      { value: 'de', label: 'DE', title: 'Deutsch' },
    ]}
  />
</header>

<main>
  {#if route.section === 'settings'}
    <SettingsPage />
  {:else if route.section === 'learn'}
    <LearnPage />
  {:else if route.section === 'play'}
    <PlayPage />
  {:else if route.section === 'yaku'}
    <YakuPage />
  {:else if route.section === 'scoring'}
    <ScoringPage />
  {:else if route.section === 'dictionary'}
    <DictionaryPage />
  {:else if route.section === 'drills'}
    <DrillsPage />
  {:else if route.section === 'credits'}
    <CreditsPage />
  {:else}
    <Home />
  {/if}
</main>

{#if route.section !== 'credits'}
  <footer><a href={linkTo('credits')}>{t(ui.credits)}</a></footer>
{/if}

<style>
  header {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1rem;
    align-items: center;
    padding: 0.5rem max(1rem, env(safe-area-inset-left));
    border-bottom: 1px solid var(--line);
  }

  header a {
    padding-block: 0.6rem;
    color: var(--text);
    text-decoration: none;
  }

  header a:hover {
    text-decoration: underline;
  }

  .brand {
    margin-right: auto;
    font-weight: 800;
  }

  .settings {
    font-size: 1.3rem;
    line-height: 1;
  }

  main {
    max-width: 62rem;
    margin-inline: auto;
    padding: 1rem;
  }

  footer {
    max-width: 62rem;
    margin-inline: auto;
    padding: 2rem 1rem;
  }
</style>
