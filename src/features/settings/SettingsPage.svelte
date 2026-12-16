<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { settings } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import { parseTiles } from '../../engine/tiles';
  import Choice from '../../ui/Choice.svelte';
  import Hand from '../../ui/Hand.svelte';
  import ProgressTransfer from './ProgressTransfer.svelte';

  const previewRows = ['1234567890m', '1234567890p', '1234567890s', '1234567z'].map(parseTiles);
</script>

<h1>{t(ui.settings)}</h1>

<div class="options">
  <Choice
    label={t(ui.theme)}
    bind:value={settings.theme}
    options={[
      { value: 'dark', label: t(ui.themeDark) },
      { value: 'light', label: t(ui.themeLight) },
    ]}
  />
  <Choice
    label={t(ui.tileSet)}
    bind:value={settings.tileSet}
    options={[
      { value: 'regular', label: t(ui.tileSetRegular) },
      { value: 'black', label: t(ui.tileSetBlack) },
    ]}
  />
  <label class="toggle">
    <input type="checkbox" bind:checked={settings.tileMarks} aria-describedby="marks-hint" />
    {t(ui.tileMarks)}
  </label>
  <p id="marks-hint">{t(ui.tileMarksHint)}</p>
  <label class="toggle">
    <input type="checkbox" bind:checked={settings.readyNotice} aria-describedby="ready-hint" />
    {t(ui.readyNotice)}
  </label>
  <p id="ready-hint">{t(ui.readyNoticeHint)}</p>
  <label class="toggle">
    <input type="checkbox" bind:checked={settings.reducedMotion} />
    {t(ui.reducedMotion)}
  </label>
</div>

<h2>{t(ui.preview)}</h2>
<div class="preview">
  {#each previewRows as tiles, index (index)}
    <Hand {tiles} />
  {/each}
</div>

<ProgressTransfer />

<style>
  .options {
    display: grid;
    gap: 1.25rem;
    justify-items: start;
  }

  .toggle {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    min-height: 2.75rem;
    font-weight: 600;
  }

  .toggle input {
    width: 1.4rem;
    height: 1.4rem;
    accent-color: var(--accent);
  }

  .toggle + p {
    margin: -1.25rem 0 0 2.15rem;
    color: var(--muted);
  }

  .preview {
    display: grid;
    gap: 0.5rem;
  }
</style>
