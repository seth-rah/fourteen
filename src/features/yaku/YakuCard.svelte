<script lang="ts">
  import { terms } from '../../content/terms';
  import type { YakuEntry } from '../../content/yaku';
  import RichText from '../../ui/RichText.svelte';
  import TermName from '../../ui/TermName.svelte';
  import YakuFacts from './YakuFacts.svelte';

  let { entry }: { entry: YakuEntry } = $props();
</script>

<article>
  <h2><TermName term={terms[entry.id]} /></h2>
  <p><RichText text={entry.summary} /></p>
  <YakuFacts {entry} />
</article>

<style>
  article {
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: 0.75rem;
    background: var(--surface);
  }

  h2 {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 400;
  }

  p {
    margin: 0.35rem 0 0.6rem;
  }
</style>
