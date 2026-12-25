'use client';

import { useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/animations/gsap';
import { FilterBar } from '@/components/ui/FilterBar';
import { PortfolioCard } from '@/components/ui/PortfolioCard';
import { PROJECT_TYPES } from '@/data/portfolio';
import type { Entry } from '@/data/types';

/** Rythme de la grille : large et étroit, étroit et large, puis pleine largeur. */
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-12'];

const isFullWidth = (index: number, total: number) => {
  const place = index % SPANS.length;
  const aloneOnRow = index === total - 1 && (place === 0 || place === 2);
  return place === 4 || aloneOnRow;
};

export const PortfolioGrid = ({ projects }: { projects: Entry<'realisations'>[] }) => {
  const [selected, setSelected] = useState('Tous');
  const [displayed, setDisplayed] = useState('Tous');
  const section = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  const filterItems = (category: string) => (
    category === 'Tous' ? projects : projects.filter((item) => item.category === category)
  );
  const categories = ['Tous', ...PROJECT_TYPES.filter((category) => filterItems(category).length)];
  const counts = Object.fromEntries(categories.map((category) => [category, filterItems(category).length]));
  const items = filterItems(displayed);

  // Les projets sortent avant que la nouvelle sélection n'entre.
  const select = (category: string) => {
    if (category === selected) return;
    setSelected(category);

    const show = () => {
      setDisplayed(category);
      const top = section.current?.offsetTop ?? 0;
      const target = top - 130;
      if (window.scrollY > target) window.scrollTo(0, target);
    };
    if (prefersReducedMotion()) {
      show();
      return;
    }
    gsap.to(grid.current, {
      opacity: 0,
      y: -24,
      duration: 0.25,
      ease: 'power2.in',
      overwrite: true,
      onComplete: () => {
        show();
        gsap.set(grid.current, { clearProps: 'opacity,transform' });
      },
    });
  };

  return (
    <div>
      <FilterBar categories={categories} selected={selected} onSelect={select} counts={counts} />

      <section ref={section} aria-label="Projets" className="pt-16 pb-24">
        <div ref={grid} className="container-koora grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-16 lg:gap-y-24">
          {items.map((item, index) => {
            const full = isFullWidth(index, items.length);
            return (
              <div key={`${displayed}-${item.id}`} className={full ? 'lg:col-span-12' : SPANS[index % SPANS.length]}>
                <PortfolioCard item={item} featured={full} />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
