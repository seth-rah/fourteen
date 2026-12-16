<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { fromCode, type SavedState } from '../../app/storage';
  import { exportCode, progress, replaceState } from '../../app/store.svelte';
  import { ui } from '../../content/ui';
  import StorageProtection from './StorageProtection.svelte';

  type Notice = 'copied' | 'copyFailed' | 'invalidCode' | 'imported';

  const FILE_NAME = 'fourteen-progress.txt';

  let pasted = $state('');
  let candidate = $state.raw<SavedState | null>(null);
  let notice = $state<Notice | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(exportCode());
      notice = 'copied';
    } catch {
      notice = 'copyFailed';
    }
  }

  function download() {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([exportCode()], { type: 'text/plain' }));
    link.download = FILE_NAME;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function check(code: string) {
    candidate = fromCode(code);
    notice = candidate ? null : 'invalidCode';
  }

  async function readFile(event: Event & { currentTarget: HTMLInputElement }) {
    const { currentTarget: input } = event;
    const [file] = input.files ?? [];
    if (file) check(await file.text());
    input.value = '';
  }

  function replace() {
    if (!candidate) return;
    replaceState(candidate);
    candidate = null;
    pasted = '';
    notice = 'imported';
  }
</script>

<section>
  <h2>{t(ui.yourProgress)}</h2>
  <StorageProtection />
  <p>{t(ui.progressHint)}</p>
  <div class="row">
    <button type="button" class="button" onclick={copy}>{t(ui.copyCode)}</button>
    <button type="button" class="button" onclick={download}>{t(ui.downloadFile)}</button>
  </div>

  <label class="code">
    {t(ui.pasteCode)}
    <textarea rows="3" spellcheck="false" autocomplete="off" bind:value={pasted}></textarea>
  </label>
  <div class="row">
    <button
      type="button"
      class="button"
      disabled={pasted.trim() === ''}
      onclick={() => check(pasted)}
    >
      {t(ui.importCode)}
    </button>
    <label class="button file">
      {t(ui.chooseFile)}
      <input class="visually-hidden" type="file" accept=".txt,text/plain" onchange={readFile} />
    </label>
  </div>

  <div role="status">
    {#if candidate}
      <div class="confirm">
        <p>
          {t(ui.confirmImport, {
            now: progress.lessons.length,
            then: candidate.progress.lessons.length,
          })}
        </p>
        <div class="row">
          <button type="button" class="button primary" onclick={replace}>{t(ui.replace)}</button>
          <button type="button" class="button" onclick={() => (candidate = null)}>
            {t(ui.cancel)}
          </button>
        </div>
      </div>
    {:else if notice}
      <p><strong>{t(ui[notice])}</strong></p>
    {/if}
  </div>
</section>

<style>
  section {
    display: grid;
    gap: 0.9rem;
    max-width: 34rem;
    margin-top: 2.5rem;
  }

  h2,
  p {
    margin: 0;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .code {
    display: grid;
    gap: 0.4rem;
    font-weight: 600;
  }

  textarea {
    width: 100%;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--line);
    border-radius: 0.6rem;
    background: var(--surface);
    color: var(--text);
    font: 0.9rem monospace;
    resize: vertical;
  }

  .file:focus-within {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }

  .confirm {
    display: grid;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--accent);
    border-radius: 0.6rem;
  }
</style>
