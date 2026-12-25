'use client';

import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { login } from '../actions';
import { FieldShell } from './FieldShell';
import { useSave } from './useSave';

export const LoginForm = () => {
  const { message, saving, onSubmit } = useSave(login);
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <FieldShell name="email" label="Email" required>
        <input id="email" name="email" type="email" required autoComplete="username" autoFocus className="field" />
      </FieldShell>
      <FieldShell name="password" label="Mot de passe" required>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
      </FieldShell>
      {message && (
        <p role="alert" className="flex items-center gap-2 text-sm">
          <AlertCircle size={16} className="text-red shrink-0" /> {message}
        </p>
      )}
      <Button type="submit" size="lg" disabled={saving} className="w-full">
        {saving ? 'Connexion…' : 'Se connecter'}
      </Button>
    </form>
  );
};
