<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import type { Attachment } from 'svelte/attachments';
  import { parseHash } from '../../app/router.svelte';
  import type { Text } from '../../content/types';
  import { provideLookUp, REFERENCE_START, referencePlace, type ReferencePlace } from './reference';
  import ReferenceWindow from './ReferenceWindow.svelte';

  interface Props {
    /** Names what the player returns to. Without it, links to reference pages just lead there. */
    backLabel: Text | null;
    onopen?: () => void;
    onclose?: () => void;
    children: Snippet;
  }

  let { backLabel, onopen, onclose, children }: Props = $props();

  let isOpen = $state(false);
  /** Kept while the window is closed, so that it opens where the player left it. */
  let place = $state.raw<ReferencePlace>(REFERENCE_START);
  let opener: Element | null = null;

  provideLookUp(() => lookUp(place));

  function lookUp(next: ReferencePlace) {
    place = next;
    if (isOpen) return;
    opener = document.activeElement;
    isOpen = true;
    onopen?.();
    history.pushState(null, '');
  }

  /** Runs once the browser has gone back, so that its back button closes the window too. */
  async function close() {
    if (!isOpen) return;
    isOpen = false;
    onclose?.();
    await tick();
    if (opener instanceof HTMLElement) opener.focus();
  }

  /** Leaving the page would end what the player is doing, so its link opens in the window instead. */
  function followInWindow(event: MouseEvent) {
    const opensNewTab = event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey;
    if (!backLabel || opensNewTab || event.defaultPrevented) return;
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    const target = link && referencePlace(parseHash(link.hash));
    if (!target) return;
    event.preventDefault();
    link.closest<HTMLElement>('[popover]')?.hidePopover();
    lookUp(target);
  }

  const catchLinks: Attachment<HTMLElement> = (element) => {
    element.addEventListener('click', followInWindow);
    return () => element.removeEventListener('click', followInWindow);
  };
</script>

<svelte:window onpopstate={close} />

<div class="host" {@attach catchLinks}>
  <div class="host" inert={isOpen}>{@render children()}</div>
  {#if isOpen && backLabel}
    <ReferenceWindow {place} {backLabel} onopen={lookUp} onclose={() => history.back()} />
  {/if}
</div>

<style>
  .host {
    display: contents;
  }
</style>
