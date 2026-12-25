import type { ReactNode } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { CountUp } from './CountUp';
import { order } from './rise';

export interface Stat {
  label: string;
  /** Un nombre est animé ; un texte est affiché tel quel. */
  value: number | string;
  icon: LucideIcon;
  hint?: string;
  /** Page à ouvrir au clic. */
  to?: string;
  /** Quelque chose attend une réponse. */
  alert?: boolean;
}

const CARD = 'rise h-full flex flex-col gap-1 p-4 sm:p-5 rounded-xl bg-white shadow-sm border-2 border-transparent';

export const StatCards = ({ stats, lead }: { stats: Stat[]; lead?: ReactNode }) => (
  <ul aria-label="Chiffres" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
    {lead && <li className="col-span-2">{lead}</li>}
    {stats.map(({ label, value, icon: Icon, hint, to, alert }, index) => {
      const content: ReactNode = (
        <>
          <span className="flex items-start justify-between gap-2">
            <span className="text-sm text-gray-dark">{label}</span>
            <span className={`hidden sm:flex p-2 rounded-xl text-petrol ${alert ? 'bg-orange' : 'bg-orange/15'}`}><Icon size={20} aria-hidden="true" /></span>
          </span>
          <span className={`font-poppins font-bold text-petrol break-words ${typeof value === 'number' ? 'text-4xl' : 'text-xl'}`}>
            {typeof value === 'number' ? <CountUp value={value} /> : value}
          </span>
          {hint && <span className="text-sm text-gray-dark">{hint}</span>}
        </>
      );
      return (
        <li key={label}>
          {to
            ? <Link href={to} style={order(index + 1)} className={`${CARD} transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-orange hover:shadow-md`}>{content}</Link>
            : <div style={order(index + 1)} className={CARD}>{content}</div>}
        </li>
      );
    })}
  </ul>
);
