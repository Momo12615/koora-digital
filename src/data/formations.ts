import type { Formation } from './types';

/** Places restantes ; `null` si la formation n'a pas de limite. */
export const remainingSeats = ({ seats }: Pick<Formation, 'seats'>, taken = 0) => (
  seats ? Math.max(0, Number(seats) - taken) : null
);

export const seatsLabel = (remaining: number) => (
  remaining === 0 ? 'Complet' : `${remaining} ${remaining > 1 ? 'places restantes' : 'place restante'}`
);

const dayFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' });

/** « 2027-01-12 » devient « 12 janvier 2027 ». */
export const formatDay = (day: string) => dayFormat.format(new Date(day));

/** Conakry est à l'heure UTC. */
export const isPast = (day: string) => day < new Date().toISOString().slice(0, 10);
