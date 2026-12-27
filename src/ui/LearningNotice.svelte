<script lang="ts">
  import { t } from '../app/language.svelte';
  import { learningAids, learningNotice } from '../content/learningNotice';
  import NoticeBox from './NoticeBox.svelte';
  import RichText from './RichText.svelte';

  /** `listsAids` adds which help there is at the table. */
  let { listsAids = false }: { listsAids?: boolean } = $props();
</script>

<NoticeBox sign="🎓" title={t(learningNotice.title)}>
  <p>{t(learningNotice.text)}</p>
  {#if listsAids}
    <p><strong>{t(learningNotice.aidsTitle)}</strong></p>
    <ul>
      {#each learningAids as aid (aid.en)}<li><RichText text={aid} /></li>{/each}
    </ul>
  {/if}
</NoticeBox>
