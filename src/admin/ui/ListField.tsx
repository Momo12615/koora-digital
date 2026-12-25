'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Plus, X } from 'lucide-react';
import type { Field } from '../schema';
import { FieldShell } from './FieldShell';

interface ListFieldProps {
  field: Field;
  value: string[];
  error?: string;
  /** « un point fort » */
  one: string;
  /** Appelé quand une ligne est ajoutée, retirée ou déplacée. */
  onChange: () => void;
}

const MAX = 30;
const ACTION = 'flex items-center justify-center size-11 shrink-0 rounded-xl text-petrol transition-colors duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-default';

/** Liste de textes courts : une ligne par point. */
export const ListField = ({ field: { name, label, required }, value, error, one, onChange }: ListFieldProps) => {
  const [rows, setRows] = useState(() => value.map((text, id) => ({ id, text })));
  const nextId = useRef(value.length);
  const adder = useRef<HTMLButtonElement>(null);
  const first = useRef(rows);

  // Les lignes sont lues dans la page : on attend qu'elles y soient.
  useEffect(() => {
    if (rows !== first.current) onChange();
  }, [rows, onChange]);

  const insert = (index: number) => {
    if (rows.length >= MAX) return;
    const id = nextId.current;
    nextId.current += 1;
    setRows(rows.toSpliced(index, 0, { id, text: '' }));
  };
  const remove = (index: number) => {
    setRows(rows.toSpliced(index, 1));
    adder.current?.focus();
  };
  const moveUp = (index: number) => setRows(rows.toSpliced(index - 1, 2, rows[index], rows[index - 1]));

  return (
    <FieldShell {...{ name, label, error, required }} group>
      <ul className="space-y-2">
        {rows.map(({ id, text }, index) => (
          <li key={id} className="flex items-center gap-1">
            <input
              name={name}
              defaultValue={text}
              maxLength={200}
              autoFocus={id >= value.length}
              aria-label={`${label}, ligne ${index + 1}`}
              onKeyDown={(event) => {
                // Entrée ajoute une ligne au lieu d'enregistrer la page.
                if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
                event.preventDefault();
                insert(index + 1);
              }}
              className="field min-w-0"
            />
            <button type="button" onClick={() => moveUp(index)} disabled={index === 0} aria-label={`Monter la ligne ${index + 1}`} className={`${ACTION} enabled:hover:bg-orange/15`}><ArrowUp size={20} /></button>
            <button type="button" onClick={() => remove(index)} aria-label={`Retirer la ligne ${index + 1}`} className={`${ACTION} hover:bg-red/15`}><X size={20} /></button>
          </li>
        ))}
      </ul>
      <button
        ref={adder}
        type="button"
        onClick={() => insert(rows.length)}
        disabled={rows.length >= MAX}
        className="mt-2 inline-flex items-center gap-2 min-h-11 px-3 rounded-xl font-medium text-petrol hover:bg-orange/15 transition-colors duration-200 cursor-pointer disabled:opacity-50"
      >
        <Plus size={20} aria-hidden="true" /> Ajouter {one}
      </button>
    </FieldShell>
  );
};
