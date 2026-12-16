<script lang="ts">
  import { onDestroy } from 'svelte';
  import { t } from '../../../app/language.svelte';
  import { ui } from '../../../content/ui';
  import { rulesFor } from '../../../engine/rules';
  import type { Action } from '../../../engine/state';
  import { forcedAction } from '../../../engine/view';
  import {
    isExpected,
    LEARNER,
    scriptedRival,
    suggestedDiscard,
  } from '../../../tracks/tableScript';
  import type { TableScreen } from '../../../tracks/types';
  import RichText from '../../../ui/RichText.svelte';
  import { Game } from '../../play/game.svelte';
  import HandEnd from '../../play/HandEnd.svelte';
  import LeaveButton from '../../play/LeaveButton.svelte';
  import LookUpButton from '../../reference/LookUpButton.svelte';
  import Note from '../../play/Note.svelte';
  import Stage from '../../play/Stage.svelte';
  import Table from '../../play/Table.svelte';

  let { screen, onfinished }: { screen: TableScreen; onfinished: () => void } = $props();

  const SEED = 1;

  let game = $state.raw<Game | null>(null);
  let wasRefused = $state(false);

  const phase = $derived(game?.state.phase);
  const move = $derived(game ? screen.moves[game.decisions] : undefined);
  const isWaitingForMove = $derived(game !== null && game.mustAct && !forcedAction(game.view));
  const isOver = $derived(game !== null && !move && !game.view.players[LEARNER]!.riichi);
  const suggestedId = $derived(
    game && move && isWaitingForMove ? suggestedDiscard(move.move, game.view) : null,
  );

  function start() {
    wasRefused = false;
    game = new Game({
      rules: rulesFor(screen.players ?? 4, 'east'),
      seed: SEED,
      script: screen.script,
      viewer: LEARNER,
      decide: scriptedRival(screen),
    });
  }

  function leave() {
    game?.stop();
    game = null;
  }

  function permits(action: Action): boolean {
    const isRight = game !== null && move !== undefined && isExpected(move.move, action, game.view);
    if (isRight) wasRefused = false;
    return isRight;
  }

  onDestroy(() => game?.stop());
</script>

{#snippet continueButton()}
  <button type="button" class="button primary" onclick={onfinished}>{t(ui.continue)}</button>
{/snippet}

<button type="button" class="button primary" onclick={start}>{t(ui.toTheTable)}</button>

{#if game && phase}
  <Stage {game}>
    {#if !game.shownWins && (phase.type === 'handEnd' || phase.type === 'matchEnd')}
      <HandEnd end={phase.end} state={game.state} viewer={LEARNER}>
        {#if screen.ending}<p><RichText text={screen.ending} /></p>{/if}
        {#snippet action()}{@render continueButton()}{/snippet}
      </HandEnd>
    {:else}
      <Table {game} {permits} onrefused={() => (wasRefused = true)} {suggestedId}>
        {#snippet menu()}
          <LookUpButton />
          <LeaveButton onleave={leave} />
        {/snippet}
        {#snippet message()}
          <Note label={t(ui.instruction)}>
            {#if isOver && !game?.shownWins}
              {#if screen.ending}<p><RichText text={screen.ending} /></p>{/if}
              {@render continueButton()}
            {:else if move && isWaitingForMove}
              {#if wasRefused}<p><strong>{t(ui.notThisMove)}</strong></p>{/if}
              <p><RichText text={move.say} /></p>
            {:else}
              <p>{t(ui.othersPlay)}</p>
            {/if}
          </Note>
        {/snippet}
      </Table>
    {/if}
  </Stage>
{/if}
