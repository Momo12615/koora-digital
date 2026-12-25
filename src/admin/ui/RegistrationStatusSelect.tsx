'use client';

import { useOptimistic, useTransition } from 'react';
import { toast } from 'sonner';
import type { RegistrationStatus } from '@/server/admin';
import { setRegistrationStatus } from '../actions';

const LABELS: Record<RegistrationStatus, string> = { nouveau: 'Nouveau', confirme: 'Confirmé', annule: 'Annulé' };
const STYLES: Record<RegistrationStatus, string> = {
  nouveau: 'border-orange bg-orange', confirme: 'border-green bg-green/20', annule: 'border-gray-medium bg-gray-medium',
};

export const RegistrationStatusSelect = ({ id, name, status }: { id: number; name: string; status: RegistrationStatus }) => {
  const [shown, show] = useOptimistic(status);
  const [, start] = useTransition();
  const choose = (next: RegistrationStatus) => start(async () => {
    show(next);
    try {
      await setRegistrationStatus(id, next);
    } catch {
      toast.error('Le changement n’a pas été enregistré. Vérifiez votre connexion internet.');
    }
  });

  return (
    <select
      aria-label={`État de l’inscription de ${name}`}
      value={shown}
      onChange={(event) => choose(event.target.value as RegistrationStatus)}
      className={`min-h-11 px-3 rounded-xl border-2 font-medium text-petrol cursor-pointer ${STYLES[shown]}`}
    >
      {Object.entries(LABELS).map(([value, label]) => <option key={value} value={value} className="bg-white">{label}</option>)}
    </select>
  );
};
