<script lang="ts">
  import type { BotLevel } from '../../ai/bots';
  import { t } from '../../app/language.svelte';
  import { goTo, route } from '../../app/router.svelte';
  import { ui } from '../../content/ui';
  import { rulesFor, type MatchLength } from '../../engine/rules';
  import Choice from '../../ui/Choice.svelte';
  import LearningNotice from '../../ui/LearningNotice.svelte';
  import Match from './Match.svelte';

  let players = $state<'4' | '3'>(route.path[0] === '3' ? '3' : '4');
  let length = $state<MatchLength>('east');
  let level = $state<BotLevel>('beginner');
  let coach = $state(false);
  let isPlaying = $state(false);

  const rules = $derived(rulesFor(players === '3' ? 3 : 4, length));
  const stop = () => (isPlaying = false);
</script>

{#if isPlaying}
  <h1 class="visually-hidden">{t(ui.play)}</h1>
  <Match
    {rules}
    {level}
    bind:coach
    finishLabel={ui.returnToMenu}
    onleave={stop}
    onfinish={() => goTo()}
  />
{:else}
  <h1>{t(ui.play)}</h1>
  <div class="setup">
    <Choice
      label={t(ui.players)}
      bind:value={players}
      options={[
        { value: '4', label: t(ui.fourPlayers) },
        { value: '3', label: t(ui.threePlayers) },
      ]}
    />
    <Choice
      label={t(ui.matchLength)}
      bind:value={length}
      options={[
        { value: 'east', label: t(ui.eastOnly) },
        { value: 'south', label: t(ui.hanchan) },
      ]}
    />
    <Choice
      label={t(ui.botLevel)}
      bind:value={level}
      options={[
        { value: 'beginner', label: t(ui.botBeginner) },
        { value: 'normal', label: t(ui.botNormal) },
        { value: 'strong', label: t(ui.botStrong) },
      ]}
    />
    <label><input type="checkbox" bind:checked={coach} /> {t(ui.coachHint)}</label>
    <LearningNotice listsAids />
    <button type="button" class="button primary" onclick={() => (isPlaying = true)}>
      {t(ui.startGame)}
    </button>
  </div>
{/if}

<style>
  .setup {
    display: grid;
    gap: 1.25rem;
    justify-items: start;
  }
</style>
