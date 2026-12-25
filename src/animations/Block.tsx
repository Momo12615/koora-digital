'use client';

import { useLayoutEffect, useRef, type HTMLAttributes, type Ref } from 'react';
import { attachBlock, type BlockOptions } from './blockMotion';

interface BlockProps extends HTMLAttributes<HTMLElement>, BlockOptions {
  as?: 'div' | 'span' | 'p' | 'li';
}

/**
 * Bloc animé à l'entrée et à la sortie de l'écran.
 * `trigger` est utile pour un bloc `sticky` : on surveille alors son parent.
 */
export const Block = ({ as = 'div', effect = 'up', delay = 0, trigger, children, ...props }: BlockProps) => {
  const ref = useRef<HTMLElement>(null);
  // Les balises admises partagent les mêmes attributs : un seul type suffit.
  const Tag = as as 'div';

  useLayoutEffect(() => {
    if (!ref.current) return undefined;
    return attachBlock(ref.current, { effect, delay, trigger });
  }, [effect, delay, trigger]);

  return <Tag ref={ref as Ref<HTMLDivElement>} data-block="waiting" {...props}>{children}</Tag>;
};
