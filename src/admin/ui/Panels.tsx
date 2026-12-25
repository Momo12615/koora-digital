import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { Field } from '../schema';
import { describe, FieldShell } from './FieldShell';

export const PANEL = 'rise scroll-mt-4 shadow-sm bg-white rounded-xl mb-6 overflow-clip';
/** Champs à gauche, aperçu à droite. */
export const SPLIT = 'grid lg:grid-cols-2 xl:grid-cols-[1fr_400px]';
/** Petite carte dans un bloc blanc. */
export const TILE = 'rounded-xl border-2 border-gray-medium transition-colors duration-200 focus-within:border-orange';

/** Fond bleu pétrole à droite d'un bloc : ce que verront les visiteurs. Il reste à l'écran pendant la saisie. */
export const Preview = ({ children }: { children: ReactNode }) => (
  <div className="p-5 sm:p-8 bg-petrol bg-grid text-white">
    <div className="lg:sticky lg:top-8">
      <h3 className="mb-5 text-lg">Aperçu sur le site</h3>
      {children}
    </div>
  </div>
);

const INPUT_TYPES: Partial<Record<Field['kind'], string>> = { phone: 'tel', email: 'email', url: 'url' };

interface TextFieldProps {
  field: Field;
  value: string;
  error?: string;
  icon?: LucideIcon;
}

/** Champ de texte, avec un symbole facultatif à gauche. */
export const TextField = ({ field: { name, label, help, required, placeholder, kind }, value, error, icon: Icon }: TextFieldProps) => {
  const shared = {
    id: name, name, placeholder, defaultValue: value, 'aria-invalid': Boolean(error), 'aria-describedby': describe(name, help, error),
  };
  return (
    <FieldShell {...{ name, label, help, error, required }}>
      {kind === 'textarea'
        ? <textarea {...shared} rows={4} className="field resize-y field-sizing-content min-h-28" />
        : (
          <div className="relative">
            {Icon && <Icon size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-petrol pointer-events-none" />}
            <input {...shared} type={INPUT_TYPES[kind] ?? 'text'} className={`field ${Icon ? 'pl-12!' : ''}`} />
          </div>
        )}
    </FieldShell>
  );
};
