<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo, route } from '../../app/router.svelte';
  import { progress } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import { isKnown, lessonsOf, suggestNext, trackById, tracks } from '../../tracks';
  import LessonPage from './LessonPage.svelte';

  const track = $derived(trackById(route.path[0]) ?? tracks[0]!);
  const lesson = $derived(lessonsOf(track).find(({ id }) => id === route.path[1]));
  const next = $derived(suggestNext(track, progress.skills));
  const otherTracks = $derived(tracks.filter(({ id }) => id !== track.id));
</script>

{#if lesson}
  {#key `${track.id}/${lesson.id}`}
    <LessonPage {track} {lesson} />
  {/key}
{:else}
  <h1>{t(track.title)}</h1>
  <p>{t(track.intro)}</p>
  {#if next}
    <a class="button primary" href={linkTo('learn', next.track.id, next.lesson.id)}>
      {t(ui.continueWith)}: {t(next.lesson.title)}
    </a>
  {/if}

  {#if track.entry}
    <p>
      <a href="{import.meta.env.BASE_URL}{track.entry.path}">{t(track.entry.title)}</a>
    </p>
  {/if}

  {#each track.stages as stage (stage.id)}
    <h2>{t(stage.title)}</h2>
    <p class="goal">{t(stage.goal)}</p>
    <ol>
      {#each stage.lessons as listed (listed.id)}
        {@const known = isKnown(listed, progress.skills)}
        <li>
          <a
            href={linkTo('learn', track.id, listed.id)}
            class:known
            class:next={listed === next?.lesson}
          >
            <span>{t(listed.title)}</span>
            {#if known}<span class="check">✓ {t(ui.known)}</span>{/if}
          </a>
        </li>
      {/each}
    </ol>
  {/each}

  {#if otherTracks.length > 0}
    <h2>{t(track === tracks[0] ? ui.themedTracks : ui.mainTrack)}</h2>
    <ul>
      {#each otherTracks as other (other.id)}
        <li><a href={linkTo('learn', other.id)}>{t(other.title)}</a></li>
      {/each}
    </ul>
  {/if}
{/if}

<style>
  h2 {
    margin: 2rem 0 0.2rem;
    font-size: 1.1rem;
  }

  .goal {
    margin: 0 0 0.7rem;
    color: var(--muted);
  }

  ol,
  ul {
    display: grid;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li a {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    min-height: 3rem;
    padding: 0.6rem 1rem;
    border: 1px solid var(--line);
    border-radius: 0.6rem;
    background: var(--surface);
    color: var(--text);
    text-decoration: none;
  }

  li a:hover,
  li .next {
    border-color: var(--accent);
  }

  .known {
    background: none;
  }

  .check {
    color: var(--muted);
    font-size: 0.9rem;
    white-space: nowrap;
  }
</style>
