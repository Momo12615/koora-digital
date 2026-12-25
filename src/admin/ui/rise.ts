import type { CSSProperties } from 'react';

/** Ordre d'arrivée d'un bloc `rise` (voir globals.css). Au-delà de 12, tout arrive ensemble. */
export const order = (index: number) => ({ '--order': Math.min(index, 12) }) as CSSProperties;
