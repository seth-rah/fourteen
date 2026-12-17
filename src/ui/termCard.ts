/** Escape closes the card of a term first, and only then what lies behind it. */
export const isTermOpen = (): boolean =>
  [...document.querySelectorAll('[popover]')].some((card) => card.matches(':popover-open'));
