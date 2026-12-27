<script lang="ts">
  import { t } from '../../../app/language.svelte';
  import { ui } from '../../../content/ui';
  import { firstGameRules, rulesFor } from '../../../engine/rules';
  import type { MatchScreen } from '../../../tracks/types';
  import Match from '../../play/Match.svelte';
  import SimplifiedRulesNotice from '../../play/SimplifiedRulesNotice.svelte';

  let { screen, onfinished }: { screen: MatchScreen; onfinished: () => void } = $props();

  let isPlaying = $state(false);
  let coach = $state(true);
</script>

{#if screen.isFirst}<SimplifiedRulesNotice />{/if}
<button type="button" class="button primary" onclick={() => (isPlaying = true)}>
  {t(ui.toTheTable)}
</button>

{#if isPlaying}
  <Match
    rules={screen.isFirst ? firstGameRules() : rulesFor(4, 'east')}
    level="beginner"
    bind:coach
    finishLabel={ui.continue}
    onleave={() => (isPlaying = false)}
    onfinish={onfinished}
    onrepeat={onfinished}
  />
{/if}
