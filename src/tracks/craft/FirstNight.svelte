<script lang="ts">
  import { notOfficialMinecraft } from '../../content/notices';
  import { t } from '../../app/language.svelte';
  import { settings } from '../../app/store.svelte';
  import { scoreWin } from '../../engine/score';
  import Tile from '../../ui/Tile.svelte';
  import WinBreakdown from '../../ui/WinBreakdown.svelte';
  import CraftingTable from './CraftingTable.svelte';
  import { itemNames } from './items';
  import { kitHand, kitPieces, kitRecipes, startingBag } from './nightKit';
  import type { RecipeId } from './recipes';
  import Sprite from './Sprite.svelte';
  import { craftTexts } from './texts';

  const TURN_GAP = 110;
  const EXPLAIN_DELAY = kitPieces.length * TURN_GAP + 900;

  let bag = $state(startingBag());
  let crafted = $state<RecipeId[]>([]);
  let isChestOpen = $state(false);
  let isRevealed = $state(false);
  let isExplained = $state(false);

  const wanted = $derived(kitRecipes.filter((id) => !crafted.includes(id)));
  const isComplete = $derived(wanted.length === 0);
  const onlyPickaxeLeft = $derived(wanted.length === 1 && wanted[0] === 'stone-pickaxe');

  function openChest() {
    isChestOpen = true;
    bag.stick = (bag.stick ?? 0) + 1;
  }

  function reveal() {
    isRevealed = true;
    setTimeout(() => (isExplained = true), settings.reducedMotion ? 0 : EXPLAIN_DELAY);
  }

  $effect(() => {
    document.documentElement.lang = settings.language;
    document.title = t(isRevealed ? craftTexts.revealTitle : craftTexts.title);
  });
</script>

<main class:night={isComplete && !isRevealed}>
  <h1>{t(isRevealed ? craftTexts.revealTitle : craftTexts.title)}</h1>

  {#if !isComplete}
    <p class="text">{t(craftTexts.task)}</p>
    <ul class="kit" aria-label={t(craftTexts.kit)}>
      {#each kitRecipes as id (id)}
        <li class:done={crafted.includes(id)}>
          <span class="goal"><Sprite item={id} decorative /></span>
          {t(itemNames[id])}
          {#if crafted.includes(id)}<span aria-hidden="true">✓</span>{/if}
        </li>
      {/each}
    </ul>
    {#if onlyPickaxeLeft}
      <div class="chest">
        <p role="status">{t(isChestOpen ? craftTexts.stickFound : craftTexts.stickMissing)}</p>
        {#if !isChestOpen}
          <button type="button" class="button" onclick={openChest}>
            <span class="goal"><Sprite item="chest" decorative /></span>
            {t(craftTexts.openChest)}
          </button>
        {/if}
      </div>
    {/if}
    <CraftingTable bind:bag {wanted} oncraft={(id) => crafted.push(id)} />
  {:else}
    <p class="text">{t(isRevealed ? craftTexts.revealText : craftTexts.ready)}</p>
    <div class="pieces">
      {#each kitPieces as { item, tile }, index (index)}
        <span class="piece" style:--delay="{index * TURN_GAP}ms">
          {#if isRevealed}
            <span class="after"><Tile {tile} /></span>
          {:else}
            <Sprite {item} />
          {/if}
        </span>
      {/each}
    </div>
    {#if !isRevealed}
      <button type="button" class="button primary" onclick={reveal}>{t(craftTexts.sleep)}</button>
    {:else if isExplained}
      <a class="button primary" href="{import.meta.env.BASE_URL}#/learn/craft">
        {t(craftTexts.showMe)}
      </a>
      <div class="breakdown"><WinBreakdown result={scoreWin(kitHand)!} beforeCalls /></div>
    {/if}
  {/if}
</main>

<footer>{t(notOfficialMinecraft)}</footer>

<style>
  main {
    display: grid;
    gap: 1.25rem;
    justify-items: center;
    align-content: start;
    max-width: 48rem;
    min-height: calc(100vh - 5rem);
    margin-inline: auto;
    padding: 1.5rem 1rem;
    transition: filter 1.5s;
  }

  .night {
    filter: brightness(0.75) saturate(0.8);
  }

  h1 {
    margin: 0;
    font-size: clamp(1.5rem, 6vw, 2.2rem);
    text-align: center;
  }

  .text,
  .chest p {
    margin: 0;
    font-size: 1.15rem;
    text-align: center;
  }

  .kit {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    justify-content: center;
    margin: 0;
    padding: 0;
    color: var(--muted);
    list-style: none;
  }

  .kit li {
    display: flex;
    gap: 0.4rem;
    align-items: center;
  }

  .kit li:not(.done) .goal {
    filter: brightness(0) invert(0.45);
  }

  .kit .done {
    color: var(--text);
    font-weight: 700;
  }

  .goal {
    display: inline-block;
    width: 1.9rem;
    height: 1.9rem;
  }

  .chest {
    display: grid;
    gap: 0.6rem;
    justify-items: center;
  }

  .chest .button {
    display: inline-flex;
    gap: 0.5rem;
    align-items: center;
  }

  .pieces {
    --tile-width: clamp(1.9rem, calc((min(100vw, 48rem) - 3rem) / 7.6), 3rem);
    display: grid;
    grid-template-columns: repeat(7, var(--tile-width));
    gap: 0.5rem;
    justify-content: center;
  }

  .piece {
    display: grid;
    place-items: center;
    width: var(--tile-width);
    height: calc(var(--tile-width) * 1.36);
  }

  .after {
    animation: turn-over 420ms ease-out var(--delay) backwards;
  }

  @keyframes turn-over {
    from {
      transform: rotateY(90deg);
    }
  }

  .breakdown {
    width: 100%;
  }

  footer {
    padding: 1rem;
    color: var(--muted);
    font-size: 0.8rem;
    text-align: center;
  }
</style>
