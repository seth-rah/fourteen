<script lang="ts">
  import { notOfficialMinecraft } from '../../content/notices';
  import { t } from '../../app/language.svelte';
  import { showFromTop } from '../../app/scrolling';
  import { settings } from '../../app/store.svelte';
  import CraftingTable from './CraftingTable.svelte';
  import { itemNames } from './items';
  import { kitPieces, kitRecipes, startingBag } from './nightKit';
  import type { RecipeId } from './recipes';
  import Reveal from './Reveal.svelte';
  import Sprite from './Sprite.svelte';
  import { craftTexts } from './texts';

  let bag = $state(startingBag());
  let crafted = $state<RecipeId[]>([]);
  let isChestOpen = $state(false);
  let isRevealed = $state(false);

  const wanted = $derived(kitRecipes.filter((id) => !crafted.includes(id)));
  const isComplete = $derived(wanted.length === 0);
  const needsBamboo = $derived(
    wanted.includes('stick') && !wanted.includes('bread') && !wanted.includes('bed'),
  );

  function openChest() {
    isChestOpen = true;
    bag['bamboo-planks'] = (bag['bamboo-planks'] ?? 0) + 1;
  }

  $effect(() => {
    if (isComplete || isRevealed) showFromTop();
  });

  $effect(() => {
    document.documentElement.lang = settings.language;
    document.documentElement.toggleAttribute('data-reduced-motion', settings.reducedMotion);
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
    {#if needsBamboo}
      <div class="chest">
        <p role="status">{t(isChestOpen ? craftTexts.bambooFound : craftTexts.bambooMissing)}</p>
        {#if !isChestOpen}
          <button type="button" class="button" onclick={openChest}>
            <span class="goal"><Sprite item="chest" decorative /></span>
            {t(craftTexts.openChest)}
          </button>
        {/if}
      </div>
    {/if}
    <CraftingTable bind:bag {wanted} oncraft={(id) => crafted.push(id)} />
  {:else if !isRevealed}
    <p class="text">{t(craftTexts.ready)}</p>
    <div class="pieces">
      {#each kitPieces as { item }, index (index)}
        <span class="piece"><Sprite {item} /></span>
      {/each}
    </div>
    <button type="button" class="button primary" onclick={() => (isRevealed = true)}>
      {t(craftTexts.sleep)}
    </button>
  {:else}
    <Reveal />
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
    display: grid;
    grid-template-columns: repeat(7, var(--hand-tile));
    gap: 2px;
    justify-content: center;
  }

  .piece {
    display: grid;
    place-items: center;
    width: var(--hand-tile);
    height: calc(var(--hand-tile) * 1.36);
  }

  footer {
    padding: 1rem;
    color: var(--muted);
    font-size: 0.8rem;
    text-align: center;
  }
</style>
