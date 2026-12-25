'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/animations/gsap';
import { watchBlock } from '@/animations/blockMotion';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  className?: string;
}

/** Compte jusqu'à `end` à chaque entrée dans l'écran. */
export const AnimatedCounter = ({ end, suffix = '', className = '' }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    const counter = { value: 0 };
    const show = () => { el.textContent = `${Math.round(counter.value)}${suffix}`; };

    const stop = watchBlock(el, (state) => {
      if (state === 'in') {
        gsap.to(counter, { value: end, duration: 1.6, ease: 'power2.out', overwrite: true, onUpdate: show });
      } else {
        gsap.killTweensOf(counter);
        counter.value = 0;
      }
    });
    return () => {
      stop();
      gsap.killTweensOf(counter);
      counter.value = end;
      show();
    };
  }, [end, suffix]);

  return <span ref={ref} className={`tabular-nums ${className}`}>{`${end}${suffix}`}</span>;
};
