'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, prefersReducedMotion } from './gsap';

interface ParallaxProps {
  children: ReactNode;
  className?: string;
}

/** Décale au défilement chaque enfant `data-depth` ; la valeur est l'amplitude du mouvement. */
export const Parallax = ({ children, className }: ParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    const context = gsap.context(() => {
      gsap.utils.toArray<SVGGElement>('[data-depth]').forEach((layer) => {
        const depth = Number(layer.dataset.depth);
        gsap.fromTo(layer, { y: depth }, {
          y: -depth,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      });
    }, el);
    return () => context.revert();
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
};
