import type { RequestStatus } from '@/server/admin';

export const KINDS = { devis: 'Demande de devis', message: 'Message' };

export const STATUS_LABELS: Record<RequestStatus, string> = {
  nouvelle: 'Nouvelle', 'en-cours': 'En cours', terminee: 'Terminée',
};

const STATUS_STYLES: Record<RequestStatus, string> = {
  nouvelle: 'bg-orange text-petrol', 'en-cours': 'bg-blue/20 text-petrol', terminee: 'bg-gray-medium text-black',
};

export const StatusBadge = ({ status }: { status: RequestStatus }) => (
  <span className={`px-2 py-0.5 rounded-full text-sm font-medium ${STATUS_STYLES[status]}`}>{STATUS_LABELS[status]}</span>
);

const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Africa/Conakry' });
export const formatDate = (date: Date) => dateFormat.format(date);
