<script lang="ts">
  import { onDestroy, untrack } from 'svelte';
  import { chooseAction, type BotLevel } from '../../ai/bots';
  import { t } from '../../app/language.svelte';
  import { randomSeed } from '../../app/seed';
  import type { Text } from '../../content/types';
  import { ui } from '../../content/ui';
  import type { Rules } from '../../engine/rules';
  import { Game } from './game.svelte';
  import HandEnd from './HandEnd.svelte';
  import LeaveButton from './LeaveButton.svelte';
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
  const phase = $derived(game.state.phase);

  onDestroy(() => game.stop());
</script>

<Stage>
  {#if !game.shownWins && (phase.type === 'handEnd' || phase.type === 'matchEnd')}
    <HandEnd end={phase.end} state={game.state} viewer={game.viewer}>
      {#if phase.type === 'matchEnd'}
        <MatchResult standings={phase.standings} viewer={game.viewer} players={rules.players} />
      {/if}
      {#snippet action()}
        {#if phase.type === 'matchEnd'}
          <button type="button" class="button primary" onclick={onfinish}>{t(finishLabel)}</button>
        {:else}
          <button type="button" class="button primary" onclick={() => game.nextHand()}>
            {t(ui.nextHand)}
          </button>
        {/if}
      {/snippet}
    </HandEnd>
  {:else}
    <Table {game} {coach}>
      {#snippet menu()}
        <label><input type="checkbox" bind:checked={coach} /> {t(ui.coach)}</label>
        <LeaveButton {onleave} />
      {/snippet}
    </Table>
  {/if}
</Stage>

<style>
  label {
    font-size: 0.9rem;
  }
</style>
