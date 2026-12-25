import type { ChangeEventHandler } from 'react';

interface HoneypotProps {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

/** Piège à robots : invisible pour les visiteurs, y compris au clavier et au lecteur d'écran. */
export const Honeypot = ({ value, onChange }: HoneypotProps) => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
    <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
  </div>
);
