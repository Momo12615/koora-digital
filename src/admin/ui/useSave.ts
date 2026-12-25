'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { unstable_rethrow } from 'next/navigation';
import { toast } from 'sonner';
import type { Result } from '../actions';

/** Envoie un formulaire sans le vider en cas d'erreur, et place le curseur sur le premier champ à corriger. */
export const useSave = (action: (form: FormData) => Promise<Result>, onDone?: (form: HTMLFormElement) => void) => {
  const [result, setResult] = useState<Result>({ ok: true });
  const [saving, startSaving] = useTransition();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget;
    startSaving(async () => {
      try {
        const next = await action(new FormData(form));
        setResult(next);
        if (next.ok) {
          onDone?.(form);
          return;
        }
        if (next.message) toast.error(next.message);
        const [first] = Object.keys(next.errors ?? {});
        const field = first && form.querySelector<HTMLElement>(`[data-field="${first}"]`);
        if (field) {
          field.scrollIntoView({ block: 'center', behavior: 'smooth' });
          field.querySelector<HTMLElement>('input:not([type=hidden]), textarea, select, button')?.focus({ preventScroll: true });
        }
      } catch (error) {
        unstable_rethrow(error);
        toast.error('Rien n’a été enregistré. Vérifiez votre connexion internet, puis réessayez.');
      }
    });
  };

  return { errors: result.errors ?? {}, message: result.message, saving, onSubmit };
};
