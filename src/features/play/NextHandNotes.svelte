<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { nextHandTexts } from '../../content/nextHand';
  import type { HandEnd, MatchState, Seat } from '../../engine/state';
  import NoticeBox from '../../ui/NoticeBox.svelte';
  import RichText from '../../ui/RichText.svelte';
  import { notesOnNextHand } from './nextHand';

  let { state, end, viewer }: { state: MatchState; end: HandEnd; viewer: Seat } = $props();
</script>

<NoticeBox sign="➡️" title={t(nextHandTexts.title)}>
  <ul>
    {#each notesOnNextHand(state, end, viewer) as note (note.en)}
      <li><RichText text={note} /></li>
    {/each}
  </ul>
</NoticeBox>
