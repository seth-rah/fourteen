<script lang="ts">
  import { formatNumber, t } from '../../../app/language.svelte';
  import { terms } from '../../../content/terms';
  import { ui } from '../../../content/ui';
  import { scoreWin, type WinInput } from '../../../engine/score';
  import { parseTiles } from '../../../engine/tiles';
  import { explainWin } from '../../../explain/explainWin';
  import type { CompareScreen } from '../../../tracks/types';
  import Hand from '../../../ui/Hand.svelte';
  import Meld from '../../../ui/Meld.svelte';
  import TermName from '../../../ui/TermName.svelte';

  let { screen }: { screen: CompareScreen } = $props();

  const NON_DEALER = 1;

  const rest = $derived(parseTiles(screen.rest));
  const called = $derived(parseTiles(screen.called));
  const winTile = $derived(parseTiles(screen.winTile)[0]!);

  function score(hand: Pick<WinInput, 'concealed' | 'melds' | 'riichi'>) {
    const result = scoreWin({
      ...hand,
      winTile,
      by: 'ron',
      players: 4,
      seatWind: NON_DEALER,
      roundWind: 0,
      doraIndicators: [],
    });
    const yaku = result ? explainWin(result).steps.filter(({ isYaku }) => isYaku) : [];
    return { points: result?.payment.total ?? null, yaku };
  }

  const closed = $derived(score({ concealed: [...rest, ...called], melds: [], riichi: 'riichi' }));
  const open = $derived(
    score({ concealed: rest, melds: [{ kind: 'chi', tiles: called, calledIndex: 0 }] }),
  );
  const openHanOf = (term: string): number =>
    open.yaku.find((step) => step.term === term)?.han ?? 0;
</script>

{#snippet summary(points: number | null)}
  <p class="total">
    {#if points === null}
      ✕ {t(ui.cannotWin)}
    {:else}
      {t(ui.points, { points: formatNumber(points) })}
    {/if}
  </p>
  <p>{t(ui.ronPossible)} <strong>{t(points === null ? ui.no : ui.yes)}</strong></p>
{/snippet}

<div class="sides">
  <section>
    <h2>{t(ui.closedWithRiichi)}</h2>
    <div class="tiles"><Hand tiles={[...rest, ...called, winTile]} /></div>
    <ul>
      {#each closed.yaku as { term, han } (term)}
        <li><span><TermName term={terms[term]} /></span> <strong>{han} han</strong></li>
      {/each}
    </ul>
    {@render summary(closed.points)}
  </section>
  <section>
    <h2>{t(ui.openWithChi)}</h2>
    <div class="tiles">
      <Hand tiles={[...rest, winTile]} />
      <Meld tiles={called} calledIndex={0} />
    </div>
    <ul>
      {#each closed.yaku as { term, han } (term)}
        {@const openHan = openHanOf(term)}
        <li>
          {#if openHan === 0}
            <s><TermName term={terms[term]} /></s> <strong>✕ {t(ui.lost)}</strong>
          {:else}
            <span><TermName term={terms[term]} /></span>
            <strong>{openHan < han ? `${han} → ${openHan}` : han} han</strong>
          {/if}
        </li>
      {/each}
    </ul>
    {@render summary(open.points)}
  </section>
</div>

<style>
  .sides {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
    gap: 1rem;
    width: 100%;
    max-width: 52rem;
  }

  section {
    min-width: 0;
    --tile-width: clamp(1.15rem, calc((min(100vw, 26rem) - 5rem) / 17), 1.6rem);
    padding: 0.8rem 1rem;
    border: 1px solid var(--line);
    border-radius: 0.75rem;
    background: var(--surface);
  }

  h2 {
    margin: 0 0 0.6rem;
    font-size: 1.1rem;
  }

  .tiles {
    display: flex;
    gap: 0.5rem;
    align-items: flex-end;
    min-height: calc(1.6rem * 1.4);
  }

  ul {
    margin: 0.8rem 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    gap: 0.5rem;
    justify-content: space-between;
    padding-block: 0.3rem;
    border-bottom: 1px solid var(--line);
  }

  strong {
    flex: none;
  }

  s {
    opacity: 0.65;
  }

  p {
    margin: 0.2rem 0 0;
  }

  .total {
    font-size: 1.15rem;
    font-weight: 700;
  }
</style>
