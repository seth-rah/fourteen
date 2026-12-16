<script lang="ts">
  import { t } from './app/language.svelte';
  import { linkTo, route } from './app/router.svelte';
  import { keepOffer, settings } from './app/store.svelte';
  import { learningNotice } from './content/learningNotice';
  import { ui } from './content/ui';
  import CreditsPage from './features/credits/CreditsPage.svelte';
  import DictionaryPage from './features/dictionary/DictionaryPage.svelte';
  import DrillsPage from './features/drills/DrillsPage.svelte';
  import Home from './features/home/Home.svelte';
  import LearnPage from './features/learn/LearnPage.svelte';
  import PlayPage from './features/play/PlayPage.svelte';
  import ScoringPage from './features/scoring/ScoringPage.svelte';
  import SettingsPage from './features/settings/SettingsPage.svelte';
  import StorageNotice from './features/settings/StorageNotice.svelte';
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
  <div class="brand">
    <a href={linkTo()} aria-label={t(ui.home)}>Fourteen</a>
    <span class="tag">{t(learningNotice.appTag)}</span>
  </div>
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

{#if keepOffer.isOpen}<StorageNotice />{/if}

{#if route.section === 'home'}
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
    display: flex;
    flex-wrap: wrap;
    column-gap: 0.6rem;
    align-items: center;
    margin-right: auto;
    font-weight: 800;
  }

  .tag {
    padding: 0.1rem 0.5rem;
    border: 1px solid var(--accent);
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
  }

  @media (width < 30rem) {
    .brand {
      flex-direction: column;
      align-items: flex-start;
    }

    .brand a {
      padding-block: 0.3rem 0.1rem;
    }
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
