'use client';

import { useState } from 'react';
import { Circle, CircleCheck, KeyRound, MonitorSmartphone } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { changePassword } from '../actions';
import { PasswordInput } from './PasswordInput';
import { useSave } from './useSave';

const CHECKS: { label: string; test: (password: string) => boolean }[] = [
  { label: 'Au moins 10 caractères (obligatoire)', test: (password) => password.length >= 10 },
  { label: 'Des lettres et des chiffres', test: (password) => /\p{L}/u.test(password) && /\d/.test(password) },
  { label: 'Une majuscule et une minuscule', test: (password) => /\p{Lu}/u.test(password) && /\p{Ll}/u.test(password) },
];

/** Changement du mot de passe : le formulaire à gauche, les conseils qui se cochent pendant la saisie à droite. */
export const PasswordPanel = () => {
  const [password, setPassword] = useState('');
  // Change après chaque réussite : les champs repartent vides et cachés.
  const [round, setRound] = useState(0);
  const { errors, saving, onSubmit } = useSave(changePassword, (form) => {
    form.reset();
    setPassword('');
    setRound((n) => n + 1);
    toast.success('Votre mot de passe est changé.');
  });

  return (
    <div className="grid lg:grid-cols-[1fr_360px]">
      <form onSubmit={onSubmit} noValidate className="p-5 sm:p-8 space-y-5">
        <div className="flex items-center gap-4">
          <span className="p-3 rounded-xl bg-orange/15 text-petrol"><KeyRound size={24} aria-hidden="true" /></span>
          <h2 className="text-xl text-petrol">Changer mon mot de passe</h2>
        </div>
        <PasswordInput key={`actuel-${round}`} name="current" label="Mot de passe actuel" autoComplete="current-password" error={errors.current} />
        <PasswordInput key={`nouveau-${round}`} name="next" label="Nouveau mot de passe" autoComplete="new-password" error={errors.next} onChange={setPassword} />
        <Button type="submit" size="lg" disabled={saving} className="w-full sm:w-auto">{saving ? 'Enregistrement…' : 'Changer le mot de passe'}</Button>
      </form>

      <div className="flex flex-col p-5 sm:p-8 bg-petrol bg-grid text-white">
        <h3 className="mb-4 text-lg">Un bon mot de passe</h3>
        <ul className="space-y-3 mb-6">
          {CHECKS.map(({ label, test }) => {
            const done = test(password);
            const Icon = done ? CircleCheck : Circle;
            return (
              <li key={label} className="flex items-start gap-3">
                <Icon key={String(done)} size={20} aria-hidden="true" className={`mt-0.5 shrink-0 ${done ? 'rise text-orange' : 'text-white/60'}`} />
                <span>{label}{done && <span className="sr-only"> : c’est bon</span>}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-auto pt-5 border-t border-white/15 flex items-start gap-3 text-sm text-white/90">
          <MonitorSmartphone size={20} aria-hidden="true" className="shrink-0 text-orange" />
          Après le changement, vos autres téléphones et ordinateurs devront se reconnecter.
        </p>
      </div>
    </div>
  );
};
