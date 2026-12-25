import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import { notFound } from 'next/navigation';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { deleteRegistration } from '@/admin/actions';
import { parseId } from '@/admin/parseId';
import { getRegistrationStats } from '@/admin/contentStats';
import { AdminPage } from '@/admin/ui/AdminPage';
import { DeleteButton } from '@/admin/ui/DeleteButton';
import { FormationTabs } from '@/admin/ui/FormationTabs';
import { RegistrationStatusSelect } from '@/admin/ui/RegistrationStatusSelect';
import { order } from '@/admin/ui/rise';
import { formatDate } from '@/admin/ui/requestLabels';
import { telLink, whatsappLink } from '@/data/links';
import { countRegistrations, findEntry, listRegistrations, NO_REGISTRATIONS } from '@/server/admin';
import { requireUser } from '@/server/auth';

export const metadata: Metadata = { title: 'Inscrits' };

const CONTACT = 'inline-flex items-center gap-2 min-h-11 px-3 rounded-xl font-medium text-petrol hover:bg-orange/15';

export default async function RegistrationsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const id = parseId((await params).id);
  if (!id) notFound();
  const [formation, people, counts] = await Promise.all([
    findEntry('formations', id), listRegistrations(id), countRegistrations(),
  ]);
  if (!formation) notFound();
  const title = String(formation.data.title);

  return (
    <AdminPage
      title={title}
      back={{ to: '/admin/formations', label: 'Formations' }}
      stats={getRegistrationStats(counts.get(id) ?? NO_REGISTRATIONS, Number(formation.data.seats ?? 0))}
    >
      <FormationTabs id={id} slug={formation.slug} active="inscrits" />
      {people.length ? (
        <ul className="space-y-3">
          {people.map(({ id: personId, name, phone, email, message, status, created_at }, index) => (
            <ViewTransition key={personId} default="none" update="item" enter="item-in" exit="item-out">
              <li style={order(index + 7)} className="rise p-4 sm:px-6 rounded-xl bg-white shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-poppins font-semibold text-petrol break-words">{name}</p>
                    <p className="break-words">+{phone}{email && <><br />{email}</>}</p>
                    <p className="text-sm text-gray-dark">Inscription le {formatDate(created_at)}</p>
                  </div>
                  <RegistrationStatusSelect id={personId} name={name} status={status} />
                </div>
                {message && <p className="mt-3 p-3 rounded-sm bg-gray-light whitespace-pre-line break-words">{message}</p>}
                <div className="flex flex-wrap items-center gap-1 mt-2 -ml-3">
                  <a href={telLink(phone)} className={CONTACT}><Phone size={20} /> Appeler</a>
                  <a href={whatsappLink(phone, `Bonjour ${name}, merci pour votre inscription à la formation « ${title} ».`)} target="_blank" rel="noopener noreferrer" className={CONTACT}><MessageCircle size={20} /> WhatsApp</a>
                  {email && <a href={`mailto:${encodeURIComponent(email)}`} className={CONTACT}><Mail size={20} /> Email</a>}
                  <DeleteButton what={`l’inscription de ${name}`} action={deleteRegistration.bind(null, personId)} />
                </div>
              </li>
            </ViewTransition>
          ))}
        </ul>
      ) : (
        <p style={order(7)} className="rise bg-white rounded-xl shadow-sm p-6">Personne n’est encore inscrit. Partagez le lien ci-dessus pour recevoir des inscriptions.</p>
      )}
    </AdminPage>
  );
}
