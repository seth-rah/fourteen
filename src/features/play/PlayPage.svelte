<script lang="ts">
  import { onDestroy } from 'svelte';
  import { chooseAction, type BotLevel } from '../../ai/bots';
  import { t } from '../../app/language.svelte';
  import { randomSeed } from '../../app/seed';
  import { ui } from '../../content/ui';
  import { rulesFor, type MatchLength } from '../../engine/rules';
  import Choice from '../../ui/Choice.svelte';
  import { Game } from './game.svelte';
  import HandEnd from './HandEnd.svelte';
  import MatchResult from './MatchResult.svelte';
  import Stage from './Stage.svelte';
  import Table from './Table.svelte';

  let players = $state<'4' | '3'>('4');
  let length = $state<MatchLength>('east');
  let level = $state<BotLevel>('beginner');
  let coach = $state(false);
  let game = $state.raw<Game | null>(null);

  const phase = $derived(game?.state.phase);

  function start() {
    game?.stop();
    const seed = randomSeed();
    const playerCount = players === '3' ? 3 : 4;
    game = new Game({
      rules: rulesFor(playerCount, length),
      seed,
      viewer: seed % playerCount,
      decide: (view) => chooseAction(view, level, seed),
    });
  }

  function leave() {
    game?.stop();
    game = null;
  }

  onDestroy(() => game?.stop());
</script>

{#if !game || !phase}
  <h1>{t(ui.play)}</h1>
  <div class="setup">
    <Choice
      label={t(ui.players)}
      bind:value={players}
      options={[
        { value: '4', label: '4' },
        { value: '3', label: '3 (Sanma)' },
      ]}
    />
    <Choice
      label={t(ui.matchLength)}
      bind:value={length}
      options={[
        { value: 'east', label: t(ui.eastOnly) },
        { value: 'south', label: 'Hanchan' },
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
    <button type="button" class="button primary" onclick={start}>{t(ui.startGame)}</button>
  </div>
{:else}
  <h1 class="visually-hidden">{t(ui.play)}</h1>
  <Stage>
    {#if phase.type === 'handEnd' || phase.type === 'matchEnd'}
      <div class="end">
        <HandEnd end={phase.end} state={game.state} viewer={game.viewer}>
          {#if phase.type === 'matchEnd'}
            <MatchResult
              standings={phase.standings}
              viewer={game.viewer}
              players={game.state.rules.players}
            />
            <button type="button" class="button primary" onclick={leave}>{t(ui.newGame)}</button>
          {:else}
            <button type="button" class="button primary" onclick={() => game?.nextHand()}>
              {t(ui.nextHand)}
            </button>
          {/if}
        </HandEnd>
      </div>
    {:else}
      <Table {game} {coach}>
        {#snippet menu()}
          <label><input type="checkbox" bind:checked={coach} /> {t(ui.coach)}</label>
          <button
            type="button"
            class="leave"
            aria-label={t(ui.leaveGame)}
            title={t(ui.leaveGame)}
            onclick={leave}
          >
            ✕
          </button>
        {/snippet}
      </Table>
    {/if}
  </Stage>
{/if}

<style>
  .setup {
    display: grid;
    gap: 1.25rem;
    justify-items: start;
  }

  .end {
    max-width: 70rem;
    margin-inline: auto;
    padding: 0.5rem max(1rem, env(safe-area-inset-left)) 1.5rem;
  }

  label {
    font-size: 0.9rem;
  }

  .leave {
    width: 2.75rem;
    height: 2.75rem;
    border: 0;
    background: none;
    color: var(--text);
    font-size: 1.1rem;
    cursor: pointer;
  }
</style>
