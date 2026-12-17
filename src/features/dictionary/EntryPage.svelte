<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { linkTo } from '../../app/router.svelte';
  import { wideScreen } from '../../app/wideScreen';
  import { entryFor, type DictionaryEntry } from '../../content/dictionary';
  import { leadingName, terms } from '../../content/terms';
  import { ui } from '../../content/ui';
  import { yakuEntry } from '../../content/yaku';
  import DeadWall from '../../ui/DeadWall.svelte';
  import LevelTag from '../../ui/LevelTag.svelte';
  import RichText from '../../ui/RichText.svelte';
  import TermName from '../../ui/TermName.svelte';
  import YakuFacts from '../yaku/YakuFacts.svelte';
  import ReadingHooks from './ReadingHooks.svelte';

  interface Props {
    entry: DictionaryEntry;
    /** The topic of this entry that was asked for. */
    openedTopic?: string;
    showsTryIt: boolean;
  }

  let { entry, openedTopic, showsTryIt }: Props = $props();

  const yaku = $derived(yakuEntry(entry.id));
</script>

{#if !wideScreen.current}
  <p class="back"><a href={linkTo('dictionary')}>← {t(ui.allTerms)}</a></p>
{/if}

<article>
  <h1><TermName term={terms[entry.id]} /></h1>
  <LevelTag level={entry.level} />

  <p class="summary"><RichText text={entry.summary} /></p>

  {#if entry.topics}
    <ul class="topics">
      {#each entry.topics as topic (topic)}
        <li class:opened={topic === openedTopic}><TermName term={terms[topic]} /></li>
      {/each}
    </ul>
  {/if}

  {#if entry.risks}
    <section class="risks" aria-labelledby="risks">
      <h2 id="risks">⚠ {t(ui.risks)}</h2>
      <ul>
        {#each entry.risks as risk (risk.en)}<li><RichText text={risk} /></li>{/each}
      </ul>
    </section>
  {/if}

  {#if entry.points}
    <ul class="points">
      {#each entry.points as point (point.en)}<li><RichText text={point} /></li>{/each}
    </ul>
  {/if}

  {#if entry.id === 'reading-tiles'}<ReadingHooks />{/if}
  {#if entry.id === 'dead-wall-rinshan'}
    <DeadWall indicators={['1z', '5s']} replacementsTaken={1} captions />
  {/if}
  {#if yaku}<YakuFacts entry={yaku} />{/if}

  {#if entry.tryIt && showsTryIt}<p>
      <a class="button" href={linkTo(...entry.tryIt.path)}>{t(entry.tryIt.label)}</a>
    </p>{/if}

  {#if entry.related}
    <h2>{t(ui.related)}</h2>
    <ul class="related">
      {#each entry.related.filter((id) => entryFor(id)) as id (id)}
        <li>
          <a class="button" href={linkTo('dictionary', id)}>{t(leadingName(terms[id]))}</a>
        </li>
      {/each}
    </ul>
  {/if}
</article>

<style>
  .back {
    margin: 0.5rem 0;
  }

  h1 {
    margin: 0 0 0.3rem;
    font-size: 1.6rem;
    font-weight: 400;
  }

  h2 {
    margin-top: 2rem;
    font-size: 1rem;
  }

  .summary {
    font-size: 1.15rem;
  }

  .risks {
    margin-block: 1.2rem;
    padding: 0.9rem 1.1rem;
    border: 2px solid var(--accent);
    border-radius: 0.75rem;
    background: var(--surface);
  }

  .risks h2 {
    margin: 0 0 0.6rem;
  }

  .risks ul {
    display: grid;
    gap: 0.6rem;
    margin: 0;
    padding-left: 1.2rem;
  }

  .points {
    display: grid;
    gap: 0.6rem;
    padding-left: 1.2rem;
  }

  .topics,
  .related {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0;
    list-style: none;
  }

  .topics li {
    padding: 0.3rem 0.8rem;
    border: 1px solid var(--line);
    border-radius: 0.6rem;
  }

  .topics .opened {
    border-color: var(--accent);
  }
</style>
