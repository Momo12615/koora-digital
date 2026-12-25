'use client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { addUser, changePassword } from '../actions';
import { describe, FieldShell } from './FieldShell';
import { useSave } from './useSave';

interface InputProps {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password';
  autoComplete: string;
  help?: string;
  error?: string;
}

const Input = ({ name, label, type, autoComplete, help, error }: InputProps) => (
  <FieldShell {...{ name, label, help, error }} required>
    <input id={name} name={name} type={type} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={describe(name, help, error)} className="field" />
  </FieldShell>
);

export const PasswordForm = () => {
  const { errors, saving, onSubmit } = useSave(changePassword, (form) => {
    form.reset();
    toast.success('Votre mot de passe est changé.');
  });
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Input name="current" label="Mot de passe actuel" type="password" autoComplete="current-password" error={errors.current} />
      <Input name="next" label="Nouveau mot de passe" type="password" autoComplete="new-password" help="Au moins 10 caractères." error={errors.next} />
      <Button type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Changer le mot de passe'}</Button>
    </form>
  );
};

export const AddUserForm = () => {
  const { errors, saving, onSubmit } = useSave(addUser, (form) => {
    form.reset();
    toast.success('Le compte est créé.');
  });
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Input name="name" label="Nom complet" type="text" autoComplete="off" error={errors.name} />
      <Input name="email" label="Email" type="email" autoComplete="off" error={errors.email} />
      <Input name="password" label="Mot de passe" type="password" autoComplete="new-password" help="Au moins 10 caractères. Donnez-le à la personne : elle pourra le changer." error={errors.password} />
      <Button type="submit" variant="secondary" disabled={saving}>{saving ? 'Création…' : 'Créer le compte'}</Button>
    </form>
  );
};
