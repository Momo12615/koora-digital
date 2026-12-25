'use client';

import { useOptimistic, useTransition } from 'react';
import { toast } from 'sonner';
import type { ContentType } from '@/data/types';
import { moveContent, setPublished } from '../actions';

type Change = { id: number; step: -1 | 1 } | { id: number; published: boolean };

const applyChange = <R extends { id: number; published: boolean }>(rows: R[], change: Change): R[] => {
  if ('published' in change) return rows.map((row) => (row.id === change.id ? { ...row, published: change.published } : row));
  const from = rows.findIndex((row) => row.id === change.id);
  const next = [...rows];
  next.splice(from + change.step, 0, ...next.splice(from, 1));
  return next;
};

/** L'écran change tout de suite ; la base suit, et l'ancien état revient en cas d'échec. */
export const useListActions = <R extends { id: number; published: boolean }>(type: ContentType, rows: R[]) => {
  const [shown, change] = useOptimistic(rows, applyChange<R>);
  const [pending, start] = useTransition();

  const run = (next: Change, action: () => Promise<void>) => start(async () => {
    change(next);
    try {
      await action();
    } catch {
      toast.error('Le changement n’a pas été enregistré. Vérifiez votre connexion internet.');
    }
  });

  return {
    shown,
    pending,
    move: (id: number, step: -1 | 1) => run({ id, step }, () => moveContent(type, id, step)),
    publish: (id: number, published: boolean) => run({ id, published }, () => setPublished(type, id, published)),
  };
};
