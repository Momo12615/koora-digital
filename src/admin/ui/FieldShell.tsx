import type { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface FieldShellProps {
  name: string;
  label: string;
  help?: string;
  error?: string;
  required?: boolean;
  /** Vrai pour un groupe de choix (icônes, couleurs), qui n'a pas un champ unique à relier. */
  group?: boolean;
  children: ReactNode;
}

/** Intitulé, aide et erreur autour d'un champ. */
export const FieldShell = ({ name, label, help, error, required, group = false, children }: FieldShellProps) => {
  const title = <>{label}{!required && <span className="font-normal text-gray"> (facultatif)</span>}</>;
  const Tag = group ? 'fieldset' : 'div';
  return (
    <Tag data-field={name} aria-describedby={group ? describe(name, help, error) : undefined}>
      {group
        ? <legend className="font-medium text-petrol mb-1">{title}</legend>
        : <label htmlFor={name} className="block font-medium text-petrol mb-1">{title}</label>}
      {help && <p id={`${name}-aide`} className="text-sm text-gray-dark mb-2">{help}</p>}
      {children}
      {error && (
        <p id={`${name}-erreur`} role="alert" className="rise flex items-center gap-2 text-sm mt-2">
          <AlertCircle size={16} className="text-red shrink-0" /> {error}
        </p>
      )}
    </Tag>
  );
};

export const describe = (name: string, help?: string, error?: string) => (
  [help && `${name}-aide`, error && `${name}-erreur`].filter(Boolean).join(' ') || undefined
);
