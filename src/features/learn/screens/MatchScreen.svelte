<script lang="ts">
  import { t } from '../../../app/language.svelte';
  import { ui } from '../../../content/ui';
  import { rulesFor } from '../../../engine/rules';
  import Match from '../../play/Match.svelte';

  let { onfinished }: { onfinished: () => void } = $props();

  let isPlaying = $state(false);
  let coach = $state(true);
</script>

<button type="button" class="button primary" onclick={() => (isPlaying = true)}>
  {t(ui.toTheTable)}
</button>

{#if isPlaying}
  <Match
    rules={rulesFor(4, 'east')}
    level="beginner"
    bind:coach
    finishLabel={ui.continue}
    onleave={() => (isPlaying = false)}
    onfinish={onfinished}
    onrepeat={onfinished}
  />
{/if}
