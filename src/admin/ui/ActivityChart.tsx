'use client';

import { useState, type KeyboardEvent } from 'react';
import type { DayActivity } from '@/server/admin';
import { order } from './rise';

const SERIES = [
  { key: 'registrations', label: 'Inscriptions', color: 'bg-orange' },
  { key: 'requests', label: 'Demandes', color: 'bg-blue' },
] as const;

const shortDay = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const label = (day: string) => shortDay.format(new Date(day));

/** Colonnes empilées par jour. Le détail s'ouvre au survol, au toucher ou avec les flèches du clavier. */
export const ActivityChart = ({ days }: { days: DayActivity[] }) => {
  const [active, setActive] = useState<number | null>(null);
  const totals = days.map(({ registrations, requests }) => registrations + requests);
  // Toujours pair, pour une graduation entière au milieu.
  const top = Math.max(4, Math.ceil(Math.max(...totals) / 2) * 2);
  const busy = days.filter((_, index) => totals[index]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((index) => Math.min(days.length - 1, Math.max(0, (index ?? days.length) + step)));
  };

  return (
    <>
      <ul className="flex flex-wrap gap-x-6 gap-y-1 mb-4 text-sm">
        {SERIES.map(({ key, label: name, color }) => (
          <li key={key} className="flex items-center gap-2"><span className={`size-3 rounded-[3px] ${color}`} /> {name}</li>
        ))}
      </ul>
      <div className="flex gap-3">
        <div aria-hidden="true" className="flex flex-col justify-between h-48 -my-2 text-sm text-gray-dark text-right tabular-nums">
          <span>{top}</span><span>{top / 2}</span><span>0</span>
        </div>
        <div className="relative flex-1 min-w-0">
          <div
            role="group"
            tabIndex={0}
            aria-label="Activité par jour. Utilisez les flèches gauche et droite."
            onKeyDown={onKeyDown}
            onBlur={() => setActive(null)}
            onPointerLeave={() => setActive(null)}
            className="relative h-44 flex border-b border-gray-medium"
          >
            <span className="absolute inset-x-0 top-0 border-t border-gray-medium" />
            <span className="absolute inset-x-0 top-1/2 border-t border-gray-medium" />
            {days.map((day, index) => (
              <div key={day.day} onPointerEnter={() => setActive(index)} className={`relative flex-1 h-full flex justify-center ${active === index ? 'bg-petrol/10' : ''}`}>
                <div style={{ ...order(0), height: `${(totals[index] / top) * 100}%` }} className="grow-up self-end w-3/5 max-w-6 flex flex-col-reverse gap-0.5">
                  {SERIES.map(({ key, color }) => day[key] > 0 && (
                    <span key={key} style={{ flexGrow: day[key] }} className={`${color} last:rounded-t-[4px]`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="flex justify-between mt-2 text-sm text-gray-dark">
            <span>{label(days[0].day)}</span><span>{label(days[Math.floor(days.length / 2)].day)}</span><span>Aujourd’hui</span>
          </div>
          <div aria-live="polite">
            {active !== null && (
              <div
                style={{ left: `${((active + 0.5) / days.length) * 100}%`, translate: `${(-(active + 0.5) / days.length) * 100}% 0` }}
                className="absolute bottom-full mb-2 px-3 py-2 rounded-sm bg-petrol text-white text-sm shadow-md whitespace-nowrap pointer-events-none"
              >
                <p className="mb-1">{label(days[active].day)}</p>
                {SERIES.map(({ key, label: name, color }) => (
                  <p key={key} className="flex items-center gap-2"><span className={`w-3 h-0.5 ${color}`} /> <strong>{days[active][key]}</strong> {name.toLowerCase()}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      {busy.length > 0 ? (
        <details className="mt-4">
          <summary className="inline-flex items-center min-h-11 font-medium text-petrol cursor-pointer hover:underline">Voir les chiffres en tableau</summary>
          <table className="w-full max-w-md text-left text-sm">
            <thead><tr className="border-b border-gray-medium"><th className="py-2">Jour</th>{SERIES.map(({ key, label: name }) => <th key={key} className="py-2 text-right">{name}</th>)}</tr></thead>
            <tbody>
              {busy.map((day) => (
                <tr key={day.day} className="border-b border-gray-medium"><td className="py-2">{label(day.day)}</td>{SERIES.map(({ key }) => <td key={key} className="py-2 text-right tabular-nums">{day[key]}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </details>
      ) : <p className="mt-4 text-gray-dark">Rien pour l’instant. Partagez le lien d’une formation pour recevoir vos premières inscriptions.</p>}
    </>
  );
};
