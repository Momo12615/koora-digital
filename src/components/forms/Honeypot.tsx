import type { ChangeEventHandler } from 'react';

interface HoneypotProps {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

/**
 * Piège à robots : invisible pour les visiteurs, y compris au clavier et au lecteur d'écran.
 * Une case à cocher, jamais un champ de texte : le remplissage automatique de Chrome y écrivait l'email,
 * et de vraies personnes étaient prises pour des robots.
 */
export const Honeypot = ({ value, onChange }: HoneypotProps) => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
    <input type="checkbox" name="website" tabIndex={-1} autoComplete="off" value="oui" checked={Boolean(value)} onChange={onChange} />
  </div>
);
