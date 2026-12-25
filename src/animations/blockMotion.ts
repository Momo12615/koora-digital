import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from './gsap';

export type BlockEffect = 'up' | 'left' | 'right' | 'scale' | 'card' | 'line' | 'words';
export type BlockState = 'in' | 'above' | 'below';

interface LayoutBox {
  top: number;
  left: number;
  bottom: number;
}

export interface BlockOptions {
  effect?: BlockEffect;
  delay?: number;
  /** Sélecteur du parent à surveiller à la place du bloc. */
  trigger?: string;
}

type OnBlockChange = (next: BlockState, previous: BlockState | null, box: LayoutBox) => void;

const NEUTRAL = { opacity: 1, x: 0, y: 0, scale: 1, scaleX: 1, rotationX: 0 };

/**
 * `below` : position du bloc avant son entrée par le bas de l'écran.
 * `above` : position du bloc une fois sorti par le haut.
 * Seuls transform et opacity sont animés, comme le demande la charte.
 */
const EFFECTS: Record<BlockEffect, { below: gsap.TweenVars; above: gsap.TweenVars }> = {
  up: { below: { opacity: 0, y: 56 }, above: { opacity: 0, y: -56 } },
  left: { below: { opacity: 0, x: -64 }, above: { opacity: 0, x: -64 } },
  right: { below: { opacity: 0, x: 64 }, above: { opacity: 0, x: 64 } },
  scale: { below: { opacity: 0, scale: 0.86 }, above: { opacity: 0, scale: 0.92 } },
  card: {
    below: { opacity: 0, y: 80, rotationX: -18, transformPerspective: 900 },
    above: { opacity: 0, y: -56, rotationX: 14, transformPerspective: 900 },
  },
  line: { below: { opacity: 1, scaleX: 0 }, above: { opacity: 1, scaleX: 0 } },
  words: {
    below: { opacity: 0, y: 36, rotationX: -50, transformPerspective: 600 },
    above: { opacity: 0, y: -28, rotationX: 40, transformPerspective: 600 },
  },
};

/** Position dans la page sans tenir compte des transform en cours. */
const layoutBox = (el: HTMLElement): LayoutBox => {
  let top = 0;
  let left = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    top += node.offsetTop;
    left += node.offsetLeft;
  }
  return { top, left, bottom: top + el.offsetHeight };
};

/**
 * Appelle `onChange('in' | 'above' | 'below')` quand le bloc entre dans
 * l'écran ou en sort, dans les deux sens de défilement.
 */
export const watchBlock = (el: HTMLElement, onChange: OnBlockChange) => {
  let state: BlockState | null = null;
  let box = layoutBox(el);

  const update = (self: ScrollTrigger) => {
    const scroll = self.scroll();
    const next: BlockState = scroll < self.start ? 'below' : scroll > self.end ? 'above' : 'in';
    if (next === state) return;
    onChange(next, state, box);
    state = next;
  };

  const trigger = ScrollTrigger.create({
    // Borné pour que les blocs du bas de page puissent toujours entrer.
    start: () => {
      box = layoutBox(el);
      const last = document.documentElement.scrollHeight - window.innerHeight - 4;
      return Math.min(box.top - window.innerHeight * 0.88, last);
    },
    end: () => box.bottom - Math.max(100, window.innerHeight * 0.16),
    invalidateOnRefresh: true,
    onEnter: update,
    onLeave: update,
    onEnterBack: update,
    onLeaveBack: update,
    onRefresh: update,
  });
  update(trigger);

  return () => trigger.kill();
};

/** Branche les animations d'entrée et de sortie d'un bloc. */
export const attachBlock = (
  el: HTMLElement,
  { effect = 'up', delay = 0, trigger }: BlockOptions = {},
) => {
  if (prefersReducedMotion()) return undefined;

  const { below, above } = EFFECTS[effect];
  const split = effect === 'words' ? new SplitText(el, { type: 'words' }) : null;
  const targets: Element | Element[] = split ? split.words : el;
  gsap.set(targets, below);
  el.dataset.block = 'ready'; // GSAP prend le relais du masquage CSS

  const stop = watchBlock((trigger && el.closest<HTMLElement>(trigger)) || el, (next, previous, box) => {
    if (next === 'in') {
      // Les blocs d'une même ligne se suivent de gauche à droite.
      const rowDelay = trigger || split ? 0 : (box.left / window.innerWidth) * 0.3;
      gsap.to(targets, {
        ...NEUTRAL,
        duration: 0.8,
        delay: delay + rowDelay,
        stagger: split ? 0.05 : 0,
        ease: 'power3.out',
        overwrite: true,
      });
    } else if (previous === 'in') {
      gsap.to(targets, {
        ...(next === 'above' ? above : below),
        duration: 0.45,
        stagger: split ? 0.02 : 0,
        ease: 'power2.in',
        overwrite: true,
      });
    } else {
      gsap.set(targets, next === 'above' ? above : below);
    }
  });

  return () => {
    stop();
    el.dataset.block = 'waiting';
    gsap.killTweensOf(targets);
    if (split) split.revert();
    else gsap.set(el, { clearProps: 'transform,opacity' });
  };
};
