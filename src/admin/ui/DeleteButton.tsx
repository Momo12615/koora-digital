'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Result } from '../actions';
import { ConfirmDialog } from './ConfirmDialog';

interface DeleteButtonProps {
  /** « cette réalisation » */
  what: string;
  /** Ce qui disparaît en même temps. */
  warning?: string;
  action: () => Promise<Result>;
  /** Page à ouvrir ensuite. */
  then?: string;
  className?: string;
}

/** Suppression en deux temps, pour éviter les erreurs. */
export const DeleteButton = ({ what, warning, action, then, className = '' }: DeleteButtonProps) => {
  const router = useRouter();
  const [asking, setAsking] = useState(false);
  const [deleting, startDeleting] = useTransition();

  const confirm = () => startDeleting(async () => {
    try {
      const result = await action();
      if (result.ok) {
        toast.success('C’est supprimé.');
        if (then) router.push(then);
      } else toast.error(result.message ?? 'La suppression n’a pas marché.');
    } catch {
      toast.error('Rien n’a été supprimé. Vérifiez votre connexion internet, puis réessayez.');
    }
    setAsking(false);
  });

  return (
    <>
      <button
        type="button"
        onClick={() => setAsking(true)}
        className={`inline-flex items-center gap-2 min-h-11 px-3 rounded-xl font-medium text-petrol hover:bg-red/15 transition-colors duration-200 cursor-pointer ${className}`}
      >
        <Trash2 size={20} className="text-red shrink-0" /> Supprimer<span className="sr-only"> {what}</span>
      </button>
      <ConfirmDialog open={asking} title={`Supprimer ${what} ?`} busy={deleting} onConfirm={confirm} onCancel={() => setAsking(false)}>
        {warning && <p className="mb-2 font-medium">{warning}</p>}
      </ConfirmDialog>
    </>
  );
};
