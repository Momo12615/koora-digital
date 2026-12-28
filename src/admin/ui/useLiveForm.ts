'use client';

import { useCallback, useRef, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import type { Result } from '../actions';
import type { Errors } from '../validate';
import { useSave } from './useSave';

/** Formulaire dont la saisie est suivie en direct, pour les aperçus et le rappel d'enregistrement. Une liste est lue comme un texte, une ligne par point. */
export const useLiveForm = <Name extends string>(action: (form: FormData) => Promise<Result>, values: Record<Name, string>, onDone?: () => void) => {
  // Le navigateur envoie « \r\n » mais relit « \n » : sans cela, un texte intact semblerait modifié.
  const [initial] = useState(() => Object.fromEntries(
    Object.entries<string>(values).map(([name, text]) => [name, text.replaceAll('\r\n', '\n')]),
  ) as Record<Name, string>);
  const [live, setLive] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [tried, setTried] = useState(initial);
  const sent = useRef(initial);
  const form = useRef<HTMLFormElement>(null);
  const names = useRef(Object.keys(initial) as Name[]);

  const read = useCallback(() => {
    const data = new FormData(form.current ?? undefined);
    return Object.fromEntries(names.current.map((name) => {
      const parts = data.getAll(name).map(String);
      return [name, parts.length > 1 ? parts.filter((part) => part.trim()).join('\n') : parts[0] ?? ''];
    })) as Record<Name, string>;
  }, []);
  const refresh = useCallback(() => setLive(read()), [read]);

  const { errors, saving, onSubmit } = useSave(action, () => {
    setSaved(sent.current);
    toast.success('C’est enregistré. Le site est à jour.');
    onDone?.();
  });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    if (!saving) {
      sent.current = read();
      setTried(sent.current);
    }
    onSubmit(event);
  };
  const changed = (Object.keys(live) as Name[]).some((name) => live[name] !== saved[name]);

  // Le message disparaît dès que le champ est corrigé.
  const shown: Errors = Object.fromEntries(Object.entries(errors).filter(([name]) => live[name as Name] === tried[name as Name]));

  return { form, live, refresh, errors: shown, saving, submit, note: changed ? 'Vous avez des changements à enregistrer.' : undefined };
};
