import { tick, untrack } from 'svelte';
import { prefersStillness } from '../app/motion';

const TRAVEL: KeyframeAnimationOptions = {
  id: 'glide',
  duration: 400,
  easing: 'cubic-bezier(0.3, 0, 0.2, 1)',
};
const FADE_IN: KeyframeAnimationOptions = {
  id: 'glide',
  duration: 250,
  delay: 250,
  fill: 'backwards',
};
const PULSE: KeyframeAnimationOptions = { id: 'glide', duration: 500, delay: 400 };

interface Look {
  box: DOMRect;
  state: string | undefined;
  opacity: string;
  border: Keyframe;
}

function lookOf(element: HTMLElement): Look {
  const { borderStyle, borderColor, opacity } = getComputedStyle(element);
  return {
    box: element.getBoundingClientRect(),
    state: element.dataset.state,
    opacity,
    border: { borderStyle, borderColor },
  };
}

const movable = (root: HTMLElement): HTMLElement[] => [
  ...root.querySelectorAll<HTMLElement>('[data-glide]'),
];

function stopGliding(element: HTMLElement) {
  for (const animation of element.getAnimations()) {
    if (animation.id === 'glide') animation.cancel();
  }
}

/** The element with the longest way travels on top, because that is the one to follow. */
function travel(element: HTMLElement, from: Look, to: Look) {
  const x = from.box.x - to.box.x;
  const y = from.box.y - to.box.y;
  const distance = Math.round(Math.hypot(x, y));
  if (distance === 0) return;
  element.animate(
    [
      { translate: `${x}px ${y}px`, zIndex: distance, opacity: from.opacity },
      { translate: '0 0', zIndex: distance, opacity: from.opacity, offset: 0.9 },
      { translate: '0 0', zIndex: distance, opacity: to.opacity },
    ],
    TRAVEL,
  );
}

/** A frame grows while a tile travels into it, and only changes its look when the tile is there. */
function reshape(frame: HTMLElement, from: Look, to: Look) {
  const sizeOf = ({ box }: Look) => ({ width: `${box.width}px`, height: `${box.height}px` });
  frame.animate([sizeOf(from), sizeOf(to)], TRAVEL);
  if (from.state === to.state) return;
  frame.animate([from.border, from.border], TRAVEL);
  if (to.state !== 'finished') return;
  frame.animate(
    [{ boxShadow: `0 0 0 0 ${to.border.borderColor}` }, { boxShadow: '0 0 0 0.6rem transparent' }],
    PULSE,
  );
}

function glide(root: HTMLElement, before: Map<string, Look>) {
  const elements = movable(root);
  elements.forEach(stopGliding);
  const looks = elements.map(lookOf);
  elements.forEach((element, index) => {
    const from = before.get(element.dataset.glide!);
    const to = looks[index]!;
    if (from) {
      travel(element, from, to);
      if (to.state) reshape(element, from, to);
    } else if ('fades' in element.dataset) {
      element.animate([{ opacity: 0 }, { opacity: 1 }], FADE_IN);
    }
  });
}

/**
 * Lets everything marked with `data-glide` travel from its old to its new place when `change` gives
 * something new. The same mark may turn up anywhere inside `root`, also in another list. `data-state`
 * marks a frame, and `data-fades` something that fades in when it is new.
 */
export function glideWhenChanged(root: () => HTMLElement | undefined, change: () => unknown) {
  $effect.pre(() => {
    change();
    const container = untrack(root);
    if (!container?.animate || untrack(prefersStillness)) return;
    const before = new Map(
      movable(container).map((element) => [element.dataset.glide!, lookOf(element)]),
    );
    void tick().then(() => glide(container, before));
  });
}
