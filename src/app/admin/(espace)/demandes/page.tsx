import type { Metadata } from 'next';
import Link from 'next/link';
import { CircleCheck, Clock, Inbox, Layers } from 'lucide-react';
import { AdminPage } from '@/admin/ui/AdminPage';
import { RequestList } from '@/admin/ui/RequestList';
import { order } from '@/admin/ui/rise';
import { countRequests, listRequests, type RequestStatus } from '@/server/admin';
import { requireUser } from '@/server/auth';

export const metadata: Metadata = { title: 'Demandes reçues' };

const TABS: { status?: RequestStatus; label: string }[] = [
  { label: 'Toutes' },
  { status: 'nouvelle', label: 'Nouvelles' },
  { status: 'en-cours', label: 'En cours' },
  { status: 'terminee', label: 'Terminées' },
];

export default async function Requests({ searchParams }: { searchParams: Promise<{ etat?: string }> }) {
  await requireUser();
  const { etat } = await searchParams;
  const active = TABS.find((tab) => tab.status === etat) ?? TABS[0];
  const [requests, counts] = await Promise.all([listRequests(active.status), countRequests()]);
  const total = counts.nouvelle + counts['en-cours'] + counts.terminee;

  return (
    <AdminPage
      title="Demandes reçues"
      intro="Les devis et les messages envoyés depuis votre site."
      stats={[
        { label: 'Reçues au total', value: total, icon: Layers },
        { label: 'Nouvelles', value: counts.nouvelle, icon: Inbox, alert: counts.nouvelle > 0, hint: counts.nouvelle ? 'Attendent une réponse' : 'Tout est à jour' },
        { label: 'En cours', value: counts['en-cours'], icon: Clock },
        { label: 'Terminées', value: counts.terminee, icon: CircleCheck },
      ]}
    >
      <nav aria-label="Trier les demandes" style={order(5)} className="rise flex flex-wrap gap-2 mb-6">
        {TABS.map(({ status, label }) => (
          <Link
            key={label}
            href={status ? `/admin/demandes?etat=${status}` : '/admin/demandes'}
            aria-current={active.label === label ? 'page' : undefined}
            className={`flex items-center min-h-11 px-4 rounded-full font-poppins text-sm font-semibold text-petrol shadow-sm transition-colors duration-200 ${active.label === label ? 'bg-orange' : 'bg-white hover:bg-orange/15'}`}
          >
            {label} <span className="ml-2 font-inter font-medium">{status ? counts[status] : total}</span>
          </Link>
        ))}
      </nav>
      {requests.length
        ? <RequestList requests={requests} />
        : <p className="rise bg-white rounded-xl shadow-sm p-6">{total ? 'Aucune demande dans cette liste.' : 'Aucune demande pour l’instant. Elles arriveront ici dès qu’un visiteur remplira un formulaire.'}</p>}
    </AdminPage>
  );
}
