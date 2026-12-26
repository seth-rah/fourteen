<script lang="ts">
  import { onDestroy } from 'svelte';
  import { t } from '../../../app/language.svelte';
  import { fill } from '../../../content/fill';
  import type { Text } from '../../../content/types';
  import { ui } from '../../../content/ui';
  import { rulesFor } from '../../../engine/rules';
  import { codeOf } from '../../../engine/tiles';
  import type { Action } from '../../../engine/state';
  import { forcedAction } from '../../../engine/view';
  import {
    isExpected,
    isWin,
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
  let refused = $state.raw<Action | null>(null);

  const phase = $derived(game?.state.phase);
  const move = $derived(game ? screen.moves[game.decisions] : undefined);
  const isWaitingForMove = $derived(game !== null && game.mustAct && !forcedAction(game.view));
  /** Such a hand is over only after the win, which waits until the others have answered the discard. */
  const endsWithWin = $derived(isWin(screen.moves.at(-1)!.move));
  const isOver = $derived(
    game !== null && !move && !endsWithWin && !game.view.players[LEARNER]!.riichi,
  );
  const suggestedId = $derived(
    game && move && isWaitingForMove ? suggestedDiscard(move.move, game.view) : null,
  );

  function start() {
    refused = null;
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
    if (isRight) refused = null;
    return isRight;
  }

  function refusalOf(action: Action): Text {
    if (action.type !== 'discard') return ui.notThisMove;
    const isRightTile = action.tileId === suggestedId;
    if (isRightTile && action.riichi) return ui.notThisMove;
    const tile = game!.view.hand.find(({ id }) => id === action.tileId)!;
    return fill(isRightTile ? ui.riichiBeforeTile : ui.notThisTile, {
      tile: `{${codeOf(tile)}}`,
    });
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
        {#if screen.ending}<p><RichText text={screen.ending} namesYakuInFull /></p>{/if}
        {#snippet action()}{@render continueButton()}{/snippet}
      </HandEnd>
    {:else}
      <Table {game} {permits} onrefused={(action) => (refused = action)} {suggestedId}>
        {#snippet menu()}
          <LookUpButton />
          <LeaveButton onleave={leave} />
        {/snippet}
        {#snippet message()}
          <Note label={t(ui.instruction)}>
            {#if isOver && !game?.shownWins}
              {#if screen.ending}<p><RichText text={screen.ending} namesYakuInFull /></p>{/if}
              {@render continueButton()}
            {:else if move && isWaitingForMove}
              {#if refused}<p><strong><RichText text={refusalOf(refused)} /></strong></p>{/if}
              <p><RichText text={move.say} namesYakuInFull /></p>
            {:else}
              <p>{t(ui.othersPlay)}</p>
            {/if}
          </Note>
        {/snippet}
      </Table>
    {/if}
  </Stage>
{/if}
