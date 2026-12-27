import { tick, untrack } from 'svelte';
import { prefersStillness } from '../app/motion';

const FADE_TIME = 250;
const PULSE_TIME = 500;

const travelling = (time: number): KeyframeAnimationOptions => ({
  id: 'glide',
  duration: time,
  easing: 'cubic-bezier(0.3, 0, 0.2, 1)',
});
const fadingIn = (travelTime: number): KeyframeAnimationOptions => ({
  id: 'glide',
  duration: FADE_TIME,
  delay: travelTime * 0.6,
  fill: 'backwards',
});
const pulsing = (travelTime: number): KeyframeAnimationOptions => ({
  id: 'glide',
  duration: PULSE_TIME,
  delay: travelTime,
});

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
function travel(element: HTMLElement, from: Look, to: Look, time: number) {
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
    travelling(time),
  );
}

/** A frame grows while a tile travels into it, and only changes its look when the tile is there. */
function reshape(frame: HTMLElement, from: Look, to: Look, time: number) {
  const sizeOf = ({ box }: Look) => ({ width: `${box.width}px`, height: `${box.height}px` });
  frame.animate([sizeOf(from), sizeOf(to)], travelling(time));
  if (from.state === to.state) return;
  frame.animate([from.border, from.border], travelling(time));
  if (to.state !== 'finished') return;
  frame.animate(
    [{ boxShadow: `0 0 0 0 ${to.border.borderColor}` }, { boxShadow: '0 0 0 0.6rem transparent' }],
    pulsing(time),
  );
}

function glide(root: HTMLElement, before: Map<string, Look>, travelTime: number) {
  const elements = movable(root);
  elements.forEach(stopGliding);
  const looks = elements.map(lookOf);
  elements.forEach((element, index) => {
    const from = before.get(element.dataset.glide!);
    const to = looks[index]!;
    if (from) {
      travel(element, from, to, travelTime);
      if (to.state) reshape(element, from, to, travelTime);
    } else if ('fades' in element.dataset) {
      element.animate([{ opacity: 0 }, { opacity: 1 }], fadingIn(travelTime));
    }
  });
}

/**
 * Lets everything marked with `data-glide` travel from its old to its new place when `change` gives
 * something new. The same mark may turn up anywhere inside `root`, also in another list. `data-state`
 * marks a frame, and `data-fades` something that fades in when it is new.
 */
export function glideWhenChanged(
  root: () => HTMLElement | undefined,
  change: () => unknown,
  travelTime: () => number,
) {
  $effect.pre(() => {
    change();
    const container = untrack(root);
    if (!container?.animate || untrack(prefersStillness)) return;
    const before = new Map(
      movable(container).map((element) => [element.dataset.glide!, lookOf(element)]),
    );
    void tick().then(() => glide(container, before, travelTime()));
  });
}
