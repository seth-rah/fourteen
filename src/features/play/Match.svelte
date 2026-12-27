<script lang="ts">
  import { onDestroy, untrack } from 'svelte';
  import { botAction, type BotLevel } from '../../ai/bots';
  import { t } from '../../app/language.svelte';
  import { randomSeed } from '../../app/seed';
  import type { Text } from '../../content/types';
  import { learningNotice } from '../../content/learningNotice';
  import { simplifiedRules } from '../../content/simplifiedRules';
  import { ui } from '../../content/ui';
  import { isSimplified, type Rules } from '../../engine/rules';
  import LearningNotice from '../../ui/LearningNotice.svelte';
  import CloseUp from './CloseUp.svelte';
  import { Game } from './game.svelte';
  import HandEnd from './HandEnd.svelte';
  import HandReview from './HandReview.svelte';
  import LeaveButton from './LeaveButton.svelte';
  import LessonsToRepeat from './LessonsToRepeat.svelte';
  import LookUpButton from '../reference/LookUpButton.svelte';
  import MatchResult from './MatchResult.svelte';
  import type { Mishap } from './mishaps';
  import NextHandNotes from './NextHandNotes.svelte';
  import SimplifiedRulesNotice from './SimplifiedRulesNotice.svelte';
  import Stage from './Stage.svelte';
  import Table from './Table.svelte';

  interface Props {
    rules: Rules;
    level: BotLevel;
    coach: boolean;
    /** Label of the button below the final result. */
    finishLabel: Text;
    /** Gets what went wrong so far, so that the page can recommend lessons. */
    onleave: (mishaps: Mishap[]) => void;
    onfinish: () => void;
    /** Called when the player goes from the final result to a lesson. */
    onrepeat?: () => void;
  }

  let {
    rules,
    level,
    coach = $bindable(),
    finishLabel,
    onleave,
    onfinish,
    onrepeat,
  }: Props = $props();

  const seed = randomSeed();
  const game = untrack(
    () =>
      new Game({
        rules,
        seed,
        viewer: seed % rules.players,
        decide: (view) => botAction(view, level, seed),
      }),
  );
  const hasSimplifiedRules = $derived(isSimplified(rules));
  const tableTag = $derived(
    t(hasSimplifiedRules ? simplifiedRules.tableTag : learningNotice.tableTag),
  );
  let showsNotice = $state(false);
  let review = $state<HTMLElement>();
  const phase = $derived(game.state.phase);

  function startNextHand() {
    showsNotice = false;
    game.nextHand();
  }

  function showReview() {
    review?.scrollIntoView();
    review?.focus({ preventScroll: true });
  }

  onDestroy(() => game.stop());
</script>

<Stage {game}>
  {#if !game.shownWins && (phase.type === 'handEnd' || phase.type === 'matchEnd')}
    <HandEnd end={phase.end} state={game.state} viewer={game.viewer}>
      {#if hasSimplifiedRules && phase.type === 'handEnd'}
        <NextHandNotes state={game.state} end={phase.end} viewer={game.viewer} />
      {/if}
      <div bind:this={review} tabindex="-1">
        <HandReview mishaps={game.handMishaps} />
      </div>
      {#if phase.type === 'matchEnd'}
        <MatchResult standings={phase.standings} viewer={game.viewer} players={rules.players} />
        <LessonsToRepeat mishaps={game.mishaps} onleave={onrepeat} />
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
        {#if game.handMishaps.length > 0}
          <button type="button" class="button" onclick={showReview}>{t(ui.handReview)}</button>
        {/if}
        <LookUpButton />
      {/snippet}
    </HandEnd>
  {:else}
    <Table {game} {coach}>
      {#snippet menu()}
        <button type="button" class="tag" onclick={() => (showsNotice = true)}>
          <span aria-hidden="true">🎓</span>
          {tableTag}
        </button>
        <label><input type="checkbox" bind:checked={coach} /> {t(ui.coach)}</label>
        <LookUpButton />
        <LeaveButton onleave={() => onleave(game.mishaps)} />
      {/snippet}
    </Table>
    {#if showsNotice}
      <CloseUp label={tableTag} onclose={() => (showsNotice = false)}>
        {#if hasSimplifiedRules}<SimplifiedRulesNotice />{/if}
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
