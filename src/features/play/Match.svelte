<script lang="ts">
  import { onDestroy, untrack } from 'svelte';
  import { chooseAction, type BotLevel } from '../../ai/bots';
  import { t } from '../../app/language.svelte';
  import { randomSeed } from '../../app/seed';
  import type { Text } from '../../content/types';
  import { learningNotice } from '../../content/learningNotice';
  import { ui } from '../../content/ui';
  import type { Rules } from '../../engine/rules';
  import LearningNotice from '../../ui/LearningNotice.svelte';
  import CloseUp from './CloseUp.svelte';
  import { Game } from './game.svelte';
  import HandEnd from './HandEnd.svelte';
  import LeaveButton from './LeaveButton.svelte';
  import LookUpButton from '../reference/LookUpButton.svelte';
  import MatchResult from './MatchResult.svelte';
  import Stage from './Stage.svelte';
  import Table from './Table.svelte';

  interface Props {
    rules: Rules;
    level: BotLevel;
    coach: boolean;
    /** Label of the button below the final result. */
    finishLabel: Text;
    onleave: () => void;
    onfinish: () => void;
  }

  let { rules, level, coach = $bindable(), finishLabel, onleave, onfinish }: Props = $props();

  const seed = randomSeed();
  const game = untrack(
    () =>
      new Game({
        rules,
        seed,
        viewer: seed % rules.players,
        decide: (view) => chooseAction(view, level, seed),
      }),
  );
  let showsNotice = $state(false);
  const phase = $derived(game.state.phase);

  function startNextHand() {
    showsNotice = false;
    game.nextHand();
  }

  onDestroy(() => game.stop());
</script>

<Stage {game}>
  {#if !game.shownWins && (phase.type === 'handEnd' || phase.type === 'matchEnd')}
    <HandEnd end={phase.end} state={game.state} viewer={game.viewer}>
      {#if phase.type === 'matchEnd'}
        <MatchResult standings={phase.standings} viewer={game.viewer} players={rules.players} />
        <p class="reminder"><span aria-hidden="true">🎓</span> {t(learningNotice.afterGame)}</p>
      {/if}
      {#snippet action()}
        {#if phase.type === 'matchEnd'}
          <button type="button" class="button primary" onclick={onfinish}>
            {t(finishLabel)}
          </button>
        {:else}
          <button type="button" class="button primary" onclick={startNextHand}>
            {t(ui.nextHand)}
          </button>
        {/if}
        <LookUpButton />
      {/snippet}
    </HandEnd>
  {:else}
    <Table {game} {coach}>
      {#snippet menu()}
        <button type="button" class="tag" onclick={() => (showsNotice = true)}>
          <span aria-hidden="true">🎓</span>
          {t(learningNotice.tableTag)}
        </button>
        <label><input type="checkbox" bind:checked={coach} /> {t(ui.coach)}</label>
        <LookUpButton />
        <LeaveButton {onleave} />
      {/snippet}
    </Table>
    {#if showsNotice}
      <CloseUp label={t(learningNotice.tableTag)} onclose={() => (showsNotice = false)}>
        <LearningNotice listsAids />
      </CloseUp>
    {/if}
  {/if}
</Stage>

<style>
  label {
    font-size: 0.9rem;
  }

  .tag {
    min-height: 2.25rem;
    padding: 0.2rem 0.7rem;
    border: 2px solid var(--accent);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
  }

  .reminder {
    max-width: 34rem;
    margin: 0;
    padding: 0.6rem 0.9rem;
    border: 2px solid var(--accent);
    border-radius: 0.6rem;
    font-weight: 600;
  }
</style>
