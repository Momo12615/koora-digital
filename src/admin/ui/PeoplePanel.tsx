'use client';

import { useId, useRef, useState } from 'react';
import { UserPlus, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { addUser, deleteUser } from '../actions';
import { Avatar } from './Avatar';
import { Badge } from './ContentCard';
import { DeleteButton } from './DeleteButton';
import { describe, FieldShell } from './FieldShell';
import { PasswordInput } from './PasswordInput';
import { useSave } from './useSave';

export interface Person {
  id: number;
  name: string;
  email: string;
  /** « 3 décembre 2026 » */
  since: string;
}

const TextInput = ({ name, label, type, error }: { name: string; label: string; type: 'text' | 'email'; error?: string }) => (
  <FieldShell {...{ name, label, error }} required>
    <input id={name} name={name} type={type} autoComplete="off" aria-invalid={Boolean(error)} aria-describedby={describe(name, undefined, error)} className="field" />
  </FieldShell>
);

/** Une carte par personne, puis une carte qui ouvre le formulaire d'ajout. */
export const PeoplePanel = ({ people, currentId }: { people: Person[]; currentId: number }) => {
  const [adding, setAdding] = useState(false);
  // Change après chaque réussite : les champs repartent vides et cachés.
  const [round, setRound] = useState(0);
  const formId = useId();
  const opener = useRef<HTMLButtonElement>(null);
  const form = useRef<HTMLFormElement>(null);

  const close = () => {
    setAdding(false);
    opener.current?.focus();
  };
  const toggle = () => {
    if (adding) return close();
    setAdding(true);
    // Le formulaire fermé est inerte : on attend son ouverture pour y placer le curseur.
    requestAnimationFrame(() => form.current?.querySelector('input')?.focus());
  };
  const { errors, saving, onSubmit } = useSave(addUser, (sent) => {
    sent.reset();
    setRound((n) => n + 1);
    close();
    toast.success('Le compte est créé.');
  });

  return (
    <>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {people.map(({ id, name, email, since }) => (
          <li key={id} className="flex flex-col rounded-xl border-2 border-gray-medium transition-colors duration-200 hover:border-orange">
            <div className="flex-1 flex items-center gap-4 p-4 sm:p-5">
              <Avatar name={name} />
              <div className="min-w-0 flex-1">
                <p className="font-poppins font-semibold text-petrol break-words">{name}</p>
                <p className="text-sm break-words">{email}</p>
                <p className="text-sm text-gray-dark">Compte créé le {since}</p>
              </div>
            </div>
            <div className="flex items-center min-h-15 px-3 py-2 border-t border-gray-medium">
              {id === currentId
                ? <Badge className="bg-orange text-petrol">C’est vous</Badge>
                : <DeleteButton what={`le compte de ${name}`} action={deleteUser.bind(null, id)} />}
            </div>
          </li>
        ))}
        <li>
          <button
            ref={opener}
            type="button"
            onClick={toggle}
            aria-expanded={adding}
            aria-controls={formId}
            className="group w-full h-full min-h-36 flex flex-col items-center justify-center gap-3 p-5 rounded-xl border-2 border-dashed border-gray text-petrol hover:border-orange hover:bg-orange/15 transition-colors duration-200 cursor-pointer"
          >
            <span className="p-3 rounded-xl bg-orange transition-[scale] duration-200 group-hover:scale-110">
              {adding ? <X size={24} aria-hidden="true" /> : <UserPlus size={24} aria-hidden="true" />}
            </span>
            <span className="font-poppins font-semibold">{adding ? 'Fermer le formulaire' : 'Ajouter une personne'}</span>
          </button>
        </li>
      </ul>

      <div id={formId} inert={!adding} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${adding ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <form ref={form} onSubmit={onSubmit} noValidate className="mt-6 p-5 sm:p-6 rounded-xl bg-gray-light">
            <h3 className="mb-5 text-lg text-petrol">Nouvelle personne</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <TextInput name="name" label="Nom complet" type="text" error={errors.name} />
              <TextInput name="email" label="Email" type="email" error={errors.email} />
              <div className="md:col-span-2">
                <PasswordInput key={round} name="password" label="Mot de passe" autoComplete="new-password" help="Au moins 10 caractères. Donnez-le à la personne : elle pourra le changer." error={errors.password} />
              </div>
            </div>
            <Button type="submit" size="lg" disabled={saving} className="mt-6 w-full sm:w-auto">{saving ? 'Création…' : 'Créer le compte'}</Button>
          </form>
        </div>
      </div>
    </>
  );
};
