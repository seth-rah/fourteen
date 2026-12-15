<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { ui } from '../../content/ui';
  import { scoreWin } from '../../engine/score';
  import Tile from '../../ui/Tile.svelte';
  import WinBreakdown from '../../ui/WinBreakdown.svelte';
  import FlipCard from './FlipCard.svelte';
  import { itemNames } from './items';
  import { kitGroups, kitHand, kitRecipes } from './nightKit';
  import Sprite from './Sprite.svelte';
  import { craftTexts, mahjongFacts } from './texts';

  const SCENE_TIME = 4600;
  const FLIP_AFTER = 900;
  const FLIP_GAP = 250;
  const COMPLETE_HAND = kitGroups.length;
  const SUMMARY = COMPLETE_HAND + 1;
  const PAIR_SIZE = 2;

  let scene = $state(0);
  let flippedScene = $state<number | null>(null);

  const current = $derived(kitGroups[scene]);

  $effect(() => {
    if (scene === SUMMARY) return;
    const flip = setTimeout(() => (flippedScene = scene), FLIP_AFTER);
    const next = setTimeout(() => scene++, SCENE_TIME);
    return () => {
      clearTimeout(flip);
      clearTimeout(next);
    };
  });

  function watchAgain() {
    flippedScene = null;
    scene = 0;
  }
</script>

{#snippet rack()}
  <ul class="rack" class:complete={scene >= COMPLETE_HAND} aria-label={t(ui.yourHand)}>
    {#each kitGroups as { tile, count }, index (tile)}
      <li>
        <span class="set">
          {#each { length: count } as _, position (position)}
            <span class="place">
              {#if index < scene}<span class="arrived"><Tile {tile} /></span>{/if}
            </span>
          {/each}
        </span>
        <span class="role">{t(count === PAIR_SIZE ? craftTexts.pair : craftTexts.group)}</span>
      </li>
    {/each}
  </ul>
{/snippet}

{#if scene < SUMMARY}
  <div class="scene">
    <div class="stage">
      {#if current}
        {#key scene}
          <p class="product">
            <span class="icon"><Sprite item={current.recipe} decorative /></span>
            {t(itemNames[current.recipe])}
          </p>
          <div class="cards">
            {#each { length: current.count } as _, index (index)}
              <FlipCard
                tile={current.tile}
                isFlipped={flippedScene === scene}
                delay={index * FLIP_GAP}
              >
                {#snippet front()}<Sprite item={current.item} />{/snippet}
              </FlipCard>
            {/each}
          </div>
        {/key}
      {:else}
        <div class="cards">
          {#each kitRecipes as recipe (recipe)}
            <span class="product-icon"><Sprite item={recipe} /></span>
          {/each}
        </div>
      {/if}
    </div>
    <p class="caption" role="status">
      {#if current}
        {t(current.match)} <strong>{t(current.role)}</strong>
      {:else}
        <strong>{t(craftTexts.complete)}</strong>
      {/if}
    </p>
    {@render rack()}
    <button type="button" class="button" onclick={() => (scene = SUMMARY)}>
      {t(craftTexts.skip)}
    </button>
  </div>
{:else}
  <p class="caption"><strong>{t(craftTexts.complete)}</strong></p>
  {@render rack()}
  <ul class="meanings" aria-label={t(craftTexts.gathered)}>
    {#each kitGroups as { item, tile, count, match } (tile)}
      <li>
        <span class="icon"><Sprite {item} decorative /></span>
        <span>{count} ×</span>
        <span aria-hidden="true">→</span>
        <Tile {tile} />
        <span>{t(match)}</span>
      </li>
    {/each}
  </ul>
  <ul class="facts">
    {#each mahjongFacts as fact (fact.en)}<li>{t(fact)}</li>{/each}
  </ul>
  <div class="onward">
    <a class="button primary" href="{import.meta.env.BASE_URL}#/learn/craft">
      {t(craftTexts.showMe)}
    </a>
    <button type="button" class="button" onclick={watchAgain}>{t(craftTexts.again)}</button>
  </div>
  <details>
    <summary>{t(craftTexts.points)}</summary>
    <WinBreakdown result={scoreWin(kitHand)!} beforeCalls />
  </details>
{/if}

<style>
  .scene {
    display: grid;
    gap: 1.25rem;
    justify-items: center;
    width: 100%;
  }

  .stage {
    --tile-width: clamp(4rem, 20vw, 5.5rem);
    display: grid;
    gap: 1rem;
    align-content: center;
    justify-items: center;
    min-height: 12rem;
  }

  .product {
    display: flex;
    gap: 0.6rem;
    align-items: center;
    margin: 0;
    font-weight: 700;
  }

  .icon {
    display: inline-block;
    width: 2.2rem;
    height: 2.2rem;
    flex: none;
  }

  .cards {
    display: flex;
    gap: 0.75rem;
  }

  .product-icon {
    width: 3.5rem;
    height: 3.5rem;
  }

  .caption {
    max-width: 34rem;
    margin: 0;
    font-size: 1.2rem;
    text-align: center;
  }

  .scene .caption {
    min-height: 6rem;
  }

  .caption strong {
    display: block;
  }

  .rack {
    --tile-width: clamp(1.2rem, calc((min(100vw, 48rem) - 4.5rem) / 14), 2.4rem);
    display: flex;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .rack li {
    display: grid;
    gap: 0.25rem;
    justify-items: center;
  }

  .set {
    display: flex;
  }

  .place {
    display: grid;
    width: var(--tile-width);
    height: calc(var(--tile-width) * 1.36);
    border: 1px dashed var(--muted);
    border-radius: 0.2rem;
    place-items: center;
  }

  .place:has(.arrived) {
    border-color: transparent;
  }

  .arrived {
    display: grid;
    animation: arrive 450ms ease-out;
  }

  @keyframes arrive {
    from {
      opacity: 0;
      transform: translateY(-3rem) scale(1.8);
    }
  }

  .role {
    color: var(--muted);
    font-size: 0.8rem;
  }

  .complete .role {
    color: var(--accent);
    font-weight: 700;
  }

  .meanings {
    --tile-width: 2rem;
    display: grid;
    gap: 0.6rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .meanings li {
    display: grid;
    grid-template-columns: 2.2rem auto auto auto 1fr;
    gap: 0.6rem;
    align-items: center;
  }

  .facts {
    display: grid;
    gap: 0.4rem;
    max-width: 34rem;
    margin: 0;
    padding-inline-start: 1.2rem;
  }

  .onward {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    justify-content: center;
  }

  details {
    width: 100%;
  }

  summary {
    padding: 0.6rem;
    color: var(--link);
    text-align: center;
    cursor: pointer;
  }
</style>
