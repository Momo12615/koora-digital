'use client';

import { useOptimistic, useTransition } from 'react';
import { toast } from 'sonner';
import type { RequestStatus } from '@/server/admin';
import { setRequestStatus } from '../actions';
import { STATUS_LABELS } from './requestLabels';

export const StatusPicker = ({ id, status }: { id: number; status: RequestStatus }) => {
  const [shown, show] = useOptimistic(status);
  const [, start] = useTransition();
  const choose = (next: RequestStatus) => start(async () => {
    show(next);
    try {
      await setRequestStatus(id, next);
    } catch {
      toast.error('Le changement n’a pas été enregistré. Vérifiez votre connexion internet.');
    }
  });

  return (
    <div role="group" aria-label="État de la demande" className="flex flex-wrap gap-2">
      {(Object.keys(STATUS_LABELS) as RequestStatus[]).map((key) => (
        <button
          key={key}
          type="button"
          aria-pressed={shown === key}
          onClick={() => choose(key)}
          className={`min-h-11 px-4 rounded-xl border-2 font-poppins font-semibold text-petrol cursor-pointer ${shown === key ? 'border-orange bg-orange' : 'border-gray-medium hover:border-orange'}`}
        >
          {STATUS_LABELS[key]}
        </button>
      ))}
    </div>
  );
};
