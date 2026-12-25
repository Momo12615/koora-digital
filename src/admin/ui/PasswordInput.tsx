'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { describe, FieldShell } from './FieldShell';

interface PasswordInputProps {
  name: string;
  label: string;
  autoComplete: 'current-password' | 'new-password';
  help?: string;
  error?: string;
  onChange?: (value: string) => void;
}

/** Mot de passe, avec un bouton pour voir ce qu'on écrit. */
export const PasswordInput = ({ name, label, autoComplete, help, error, onChange }: PasswordInputProps) => {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <FieldShell {...{ name, label, help, error }} required>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={shown ? 'text' : 'password'}
          autoComplete={autoComplete}
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={Boolean(error)}
          aria-describedby={describe(name, help, error)}
          onChange={(event) => onChange?.(event.target.value)}
          className="field pr-14!"
        />
        <button
          type="button"
          onClick={() => setShown(!shown)}
          aria-label={shown ? 'Cacher le mot de passe' : 'Voir le mot de passe'}
          aria-controls={name}
          className="absolute inset-y-0 right-0 w-12 flex items-center justify-center rounded-sm text-petrol hover:bg-orange/15 transition-colors duration-200 cursor-pointer"
        >
          <Icon size={20} aria-hidden="true" />
        </button>
      </div>
    </FieldShell>
  );
};
