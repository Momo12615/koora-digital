import type { ReactNode } from 'react';
import type { BlockEffect } from '@/animations/blockMotion';
import { Block } from '@/animations/Block';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: string;
  hoverEffect?: boolean;
  effect?: BlockEffect;
}

/** Carte de la charte, animée à l'entrée et à la sortie de l'écran. */
export const Card = ({
  children,
  className = '',
  padding = 'p-6',
  hoverEffect = true,
  effect = 'card',
}: CardProps) => (
  // `translate` et non `transform` au survol : GSAP pilote déjà `transform`.
  <Block
    effect={effect}
    className={`rounded-xl bg-white text-black border border-gray-medium shadow-sm transition-[translate,box-shadow,border-color] duration-300 ${
      hoverEffect ? 'hover:-translate-y-2 hover:shadow-md hover:border-orange' : ''
    } ${padding} ${className}`}
  >
    {children}
  </Block>
);
