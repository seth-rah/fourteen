<script lang="ts">
  import { t } from '../app/language.svelte';
  import { linkTo } from '../app/router.svelte';
  import { entryFor } from '../content/dictionary';
  import { fullName, isYaku, leadingName, terms, type TermId } from '../content/terms';
  import { ui } from '../content/ui';
  import RichText from './RichText.svelte';
  import TermName from './TermName.svelte';

  interface Props {
    id: TermId;
    label?: string;
    /** Stays with the last word of the name. */
    punctuation?: string;
    namesYakuInFull?: boolean;
  }

  let { id, label, punctuation = '', namesYakuInFull = false }: Props = $props();

  const term = $derived(terms[id]);
  const entry = $derived(entryFor(id));
  const name = $derived(namesYakuInFull && isYaku(id) ? fullName(id) : leadingName(term));
  const words = $derived(label ?? t(name));
  const popoverId = $props.id();

  /** Summaries link further terms, so each one is only drawn once it is opened. */
  let isOpen = $state(false);
</script>

<button type="button" class="term" popovertarget={popoverId} aria-label={words}>
  <span class="words">{words}</span>{punctuation}
</button><span
  id={popoverId}
  popover="auto"
  class="card"
  role="dialog"
  aria-label={t(leadingName(term))}
  onbeforetoggle={({ newState }) => (isOpen = newState === 'open')}
>
  <span class="name"><TermName {term} /></span>
  {#if isOpen && entry}<span class="summary"><RichText text={entry.summary} /></span>{/if}
  <span class="actions">
    <a href={linkTo('dictionary', id)}>{t(ui.openInDictionary)}</a>
    <button class="button" type="button" popovertarget={popoverId} popovertargetaction="hide">
      {t(ui.close)}
    </button>
  </span>
</span>

<style>
  .term {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    font-weight: 600;
    text-align: inherit;
    white-space: normal;
    cursor: pointer;
  }

  .words {
    text-decoration: underline 2px dotted var(--accent);
    text-underline-offset: 0.25em;
  }

  .card {
    max-width: min(26rem, calc(100vw - 2rem));
    margin: auto;
    padding: 1.25rem;
    border: 1px solid var(--line);
    border-radius: 0.75rem;
    background: var(--surface);
    color: var(--text);
    font-size: 1rem;
    font-weight: 400;
    text-align: left;
    white-space: normal;
  }

  .card::backdrop {
    background: rgb(0 0 0 / 0.4);
  }

  .name {
    display: block;
    font-size: 1.15rem;
  }

  .summary {
    display: block;
    margin-top: 0.6rem;
  }

  .actions {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    margin-top: 1rem;
  }
</style>
