<script lang="ts">
  import { tick, untrack } from 'svelte';
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { scrollIntoReach, showFromTop } from '../../app/scrolling';
  import { completeLesson, progress } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import { endingOf, lessonKey, nextLesson } from '../../tracks';
  import type { Lesson, Track } from '../../tracks/types';
  import RichText from '../../ui/RichText.svelte';
  import TileRows from '../../ui/TileRows.svelte';
  import { provideTileSkin } from '../../ui/tileSkin';
  import BlocksScreen from './screens/BlocksScreen.svelte';
  import BuildScreen from './screens/BuildScreen.svelte';
  import CompareScreen from './screens/CompareScreen.svelte';
  import CraftScreen from './screens/CraftScreen.svelte';
  import MatchScreen from './screens/MatchScreen.svelte';
  import PickScreen from './screens/PickScreen.svelte';
  import SoloScreen from './screens/SoloScreen.svelte';
  import TableScreen from './screens/TableScreen.svelte';
  import TrackEnding from './TrackEnding.svelte';

  let { track, lesson }: { track: Track; lesson: Lesson } = $props();

  const THEMED_LOOK_TIME = 1800;

  let position = $state(0);
  let isSolved = $state(false);

  const screen = $derived(lesson.screens[position]);
  const isFinished = $derived(position >= lesson.screens.length);
  const canContinue = $derived(isSolved || screen?.type === 'say' || screen?.type === 'compare');
  /** These bring their own way to continue. */
  const endsItself = $derived(screen?.type === 'table' || screen?.type === 'match');
  /** The win takes the place of the hand and its instruction. */
  const showsWin = $derived(screen?.type === 'solo' && isSolved);
  const next = $derived(isFinished ? nextLesson(track, progress.lessons) : undefined);
  const ending = $derived(isFinished ? endingOf(track, progress.lessons) : undefined);

  let text = $state<HTMLElement>();

  async function advance() {
    position++;
    isSolved = false;
    if (position >= lesson.screens.length) {
      completeLesson(lessonKey(track, lesson));
    }
    await tick();
    showFromTop(text);
  }

  let continueButton = $state<HTMLElement>();

  async function solve() {
    isSolved = true;
    await tick();
    if (showsWin) showFromTop();
    else if (continueButton) scrollIntoReach(continueButton);
  }

  if (untrack(() => track.skin)) {
    provideTileSkin(() => (screen?.themed && !isSolved ? track.skin : undefined));
  }

  $effect(() => {
    if (screen?.type !== 'say' || !screen.themed) return;
    const timer = setTimeout(() => (isSolved = true), THEMED_LOOK_TIME);
    return () => clearTimeout(timer);
  });
</script>

<p class="back"><a href={linkTo('learn', track.id)}>← {t(track.title)}</a></p>
{#if !ending}
  <h1>{t(lesson.title)}</h1>
  <progress max={lesson.screens.length} value={position} aria-label={t(ui.lessonProgress)}
  ></progress>
{/if}

{#if screen}
  <section>
    {#if !showsWin}
      <p class="text" tabindex="-1" bind:this={text}>
        <RichText text={screen.text} namesYakuInFull />
      </p>
    {/if}
    {#key position}
      {#if screen.type === 'say'}
        {#if screen.tiles}<TileRows rows={screen.tiles} />{/if}
      {:else if screen.type === 'pick'}
        <PickScreen {screen} onsolved={solve} />
      {:else if screen.type === 'build'}
        <BuildScreen {screen} onsolved={solve} />
      {:else if screen.type === 'blocks'}
        <BlocksScreen {screen} onsolved={solve} />
      {:else if screen.type === 'craft'}
        <CraftScreen {screen} onsolved={solve} />
      {:else if screen.type === 'solo'}
        <SoloScreen {screen} onsolved={solve} />
      {:else if screen.type === 'compare'}
        <CompareScreen {screen} />
      {:else if screen.type === 'table'}
        <TableScreen {screen} onfinished={advance} />
      {:else if screen.type === 'match'}
        <MatchScreen {screen} onfinished={advance} />
      {/if}
    {/key}
    {#if !endsItself}
      <button
        class="button primary continue"
        type="button"
        disabled={!canContinue}
        onclick={advance}
        bind:this={continueButton}
      >
        {t(ui.continue)}
      </button>
    {/if}
  </section>
{:else if ending}
  <TrackEnding {ending} bind:heading={text} />
{:else}
  <section>
    <p class="text" tabindex="-1" bind:this={text}><strong>{t(ui.lessonDone)}</strong></p>
    {#if next}
      <a class="button primary" href={linkTo('learn', track.id, next.id)}>
        {t(ui.nextLesson)}: {t(next.title)}
      </a>
    {/if}
    {#if lesson.tryIt}
      <a class="button" href={linkTo(...lesson.tryIt.path)}>{t(lesson.tryIt.label)}</a>
    {/if}
    <a class="button" href={linkTo('learn', track.id)}>{t(ui.allLessons)}</a>
  </section>
{/if}

<style>
  .back {
    margin: 0.5rem 0;
  }

  h1 {
    margin: 0 0 0.6rem;
    font-size: 1.5rem;
  }

  progress {
    width: 100%;
    height: 0.5rem;
    accent-color: var(--accent);
  }

  section {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.1rem;
    justify-items: center;
    padding-block: 1.1rem;
  }

  .text {
    max-width: 38rem;
    margin: 0;
    font-size: 1.125rem;
    text-align: center;
    text-wrap: balance;
  }

  @media (width >= 30rem) {
    section {
      gap: 1.5rem;
      padding-block: 1.5rem;
    }

    .text {
      font-size: 1.25rem;
    }
  }

  .continue {
    min-width: 12rem;
  }
</style>
