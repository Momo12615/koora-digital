'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Trash2 } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  /** « Supprimer cette formation ? » */
  title: string;
  children?: ReactNode;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const BUTTON = 'min-h-11 px-5 rounded-xl font-poppins font-semibold cursor-pointer disabled:opacity-50';

/** Fenêtre de confirmation. L'ouverture et la fermeture sont animées dans globals.css (`dialog-koora`). */
export const ConfirmDialog = ({ open, title, children, busy, onConfirm, onCancel }: ConfirmDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onCancel}
      onCancel={(event) => { if (busy) event.preventDefault(); }}
      // Un clic sur le fond, autour de la fenêtre, annule.
      onClick={(event) => { if (event.target === event.currentTarget && !busy) onCancel(); }}
      className="dialog-koora m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white text-black shadow-lg"
    >
      <div className="p-6 sm:p-8 text-left">
        <span className="inline-flex p-3 mb-4 rounded-xl bg-red/15 text-petrol"><Trash2 size={24} aria-hidden="true" /></span>
        <h2 id={titleId} className="text-xl text-petrol mb-2">{title}</h2>
        {children}
        <p>Vous ne pourrez pas revenir en arrière.</p>
        <div className="flex flex-wrap gap-3 mt-6">
          <button type="button" autoFocus onClick={onCancel} disabled={busy} className={`${BUTTON} border-2 border-gray-medium text-petrol hover:bg-gray-light`}>Non, garder</button>
          <button type="button" onClick={onConfirm} disabled={busy} className={`${BUTTON} bg-red text-black`}>{busy ? 'Suppression…' : 'Oui, supprimer'}</button>
        </div>
      </div>
    </dialog>
  );
};
