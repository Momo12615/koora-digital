'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/animations/gsap';

interface FilterBarProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
  /** Nombre d'éléments par catégorie, affiché à côté du nom. */
  counts?: Record<string, number>;
}

/** Filtres collés sous le menu tant que leur conteneur est à l'écran ; la pastille orange glisse vers le choix actif. */
export const FilterBar = ({ categories, selected, onSelect, counts }: FilterBarProps) => {
  const list = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const container = list.current;
    if (!container) return undefined;

    const place = (animate: boolean) => {
      const button = container.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!button) return;
      gsap.to(pill.current, {
        x: button.offsetLeft,
        y: button.offsetTop,
        width: button.offsetWidth,
        height: button.offsetHeight,
        opacity: 1,
        duration: animate && !prefersReducedMotion() ? 0.45 : 0,
        ease: 'power3.out',
        overwrite: true,
      });
      // Sur mobile, la liste défile : on garde le choix actif visible.
      container.scrollTo({
        left: button.offsetLeft - (container.clientWidth - button.offsetWidth) / 2,
        behavior: animate && !prefersReducedMotion() ? 'smooth' : 'auto',
      });
    };

    place(placed.current);
    placed.current = true;
    // La première notification arrive dès l'abonnement : l'ignorer évite de couper le glissement.
    let ready = false;
    const observer = new ResizeObserver(() => {
      if (ready) place(false);
      ready = true;
    });
    observer.observe(container);
    document.fonts.ready.then(() => { if (!gsap.isTweening(pill.current)) place(false); });
    return () => observer.disconnect();
  }, [selected]);

  return (
    <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-medium">
      <div className="container-koora">
        <div
          ref={list}
          role="group"
          aria-label="Filtrer par catégorie"
          className="relative flex gap-1 py-3 overflow-x-auto no-scrollbar lg:justify-center"
        >
          <span ref={pill} aria-hidden="true" className="absolute left-0 top-0 rounded-full bg-orange opacity-0" />
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selected === category}
              onClick={() => onSelect(category)}
              className={`relative shrink-0 px-4 py-2 rounded-full font-poppins text-sm font-semibold text-petrol cursor-pointer transition-colors duration-200 ${
                selected === category ? '' : 'hover:bg-gray-light'
              }`}
            >
              {category}
              {counts && <span className="ml-2 font-inter font-medium opacity-80">{counts[category]}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
