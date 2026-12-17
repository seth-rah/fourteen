import type { Attachment } from 'svelte/attachments';

function surroundingsOf(element: Element): Element[] {
  const { parentElement } = element;
  if (!parentElement) return [];
  const siblings = [...parentElement.children].filter((other) => other !== element);
  return parentElement === document.body
    ? siblings
    : [...siblings, ...surroundingsOf(parentElement)];
}

/** Moves the focus into an overlay and keeps it there until the overlay closes. */
export const coverPage: Attachment<HTMLElement> = (overlay) => {
  const opener = document.activeElement;
  const covered = surroundingsOf(overlay).filter((element) => !element.hasAttribute('inert'));
  for (const element of covered) element.toggleAttribute('inert', true);
  overlay.focus();
  return () => {
    for (const element of covered) element.toggleAttribute('inert', false);
    if (opener instanceof HTMLElement) opener.focus();
  };
};
