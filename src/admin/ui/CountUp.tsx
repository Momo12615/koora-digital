'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/animations/gsap';

/** Compte depuis 0 à l'arrivée, puis depuis l'ancien nombre quand il change. */
export const CountUp = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const counter = useRef({ value: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    const show = () => { el.textContent = String(Math.round(counter.current.value)); };
    show();
    const tween = gsap.to(counter.current, { value, duration: 0.9, delay: 0.15, ease: 'power2.out', onUpdate: show });
    return () => { tween.kill(); };
  }, [value]);

  return <span ref={ref}>{value}</span>;
};
