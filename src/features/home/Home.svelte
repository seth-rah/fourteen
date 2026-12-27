<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { ui } from '../../content/ui';
  import { parseTiles, type TileCode } from '../../engine/tiles';
  import Hand from '../../ui/Hand.svelte';
  import LearningNotice from '../../ui/LearningNotice.svelte';
  import Tile from '../../ui/Tile.svelte';
  import WorkInProgressTag from '../../ui/WorkInProgressTag.svelte';
  import type { Text } from '../../content/types';
  import InstallHint from './InstallHint.svelte';

  interface Section {
    path: string;
    title: Text;
    hint: Text;
    tile: TileCode;
    isUnfinished?: boolean;
  }

  const winningHand = parseTiles('123m406p789s777z22z');

  const sections: Section[] = [
    { path: 'learn', title: ui.tutorial, hint: ui.tutorialHint, tile: '1p' },
    { path: 'yaku', title: ui.yaku, hint: ui.yakuHint, tile: '6z' },
    { path: 'scoring', title: ui.scoring, hint: ui.scoringHint, tile: '8p' },
    { path: 'dictionary', title: ui.dictionary, hint: ui.dictionaryHint, tile: '1s' },
    { path: 'drills', title: ui.drills, hint: ui.drillsHint, tile: '3m', isUnfinished: true },
    { path: 'play', title: ui.play, hint: ui.playHint, tile: '1z' },
  ];
</script>

<section class="intro">
  <h1>Fourteen</h1>
  <p>{t(ui.tagline)}</p>
  <Hand tiles={winningHand} />
</section>

<div class="notice"><LearningNotice /></div>

<nav aria-label={t(ui.sections)}>
  {#each sections as section (section.path)}
    <a href={linkTo(section.path)}>
      <span class="icon" aria-hidden="true"><Tile tile={section.tile} marks={false} /></span>
      <span>
        <strong>
          {t(section.title)}
          {#if section.isUnfinished}<WorkInProgressTag />{/if}
        </strong>
        <span class="hint">{t(section.hint)}</span>
      </span>
    </a>
  {/each}
</nav>

<InstallHint />

<style>
  .intro {
    margin-block: 1.5rem;
  }

  .notice {
    margin-bottom: 1.5rem;
  }

  h1 {
    margin: 0;
    font-size: clamp(2.25rem, 8vw, 3.5rem);
    letter-spacing: -0.03em;
    line-height: 1.05;
  }

  p {
    margin: 0.5rem 0 1.5rem;
    color: var(--muted);
    font-size: 1.1rem;
  }

  nav {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
    gap: 0.75rem;
  }

  a {
    display: flex;
    gap: 1rem;
    align-items: center;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: 0.75rem;
    background: var(--surface);
    color: inherit;
    text-decoration: none;
  }

  a:hover {
    border-color: var(--accent);
  }

  .icon {
    display: flex;
  }

  strong,
  .hint {
    display: block;
  }

  .hint {
    color: var(--muted);
  }
</style>
