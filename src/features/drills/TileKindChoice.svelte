<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { settings } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import { TILE_KINDS, type TileKind } from '../../engine/tiles';

  let { onchange }: { onchange: () => void } = $props();

  const NAMES: Record<TileKind, string> = {
    man: 'Man',
    pin: 'Pin',
    sou: 'Sou',
    winds: 'Winds',
    dragons: 'Dragons',
  };

  const isOnlyOne = (kind: TileKind) =>
    settings.readingKinds.length === 1 && settings.readingKinds.includes(kind);
</script>

<fieldset>
  <legend>{t(ui.tilesToPractise)}</legend>
  {#each TILE_KINDS as kind (kind)}
    <label>
      <input
        type="checkbox"
        value={kind}
        disabled={isOnlyOne(kind)}
        bind:group={settings.readingKinds}
        {onchange}
      />
      {NAMES[kind]}
    </label>
  {/each}
</fieldset>

<style>
  fieldset {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.1rem;
    margin: 0.9rem 0 0;
    padding: 0.4rem 0.9rem;
    border: 1px solid var(--line);
    border-radius: 0.6rem;
  }

  label {
    display: flex;
    gap: 0.45rem;
    align-items: center;
    min-height: 2.5rem;
  }

  input {
    width: 1.25rem;
    height: 1.25rem;
    accent-color: var(--accent);
  }
</style>
