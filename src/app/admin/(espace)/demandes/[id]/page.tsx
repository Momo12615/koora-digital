import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CalendarDays, CircleDot, FileText, Mail, MessageCircle, Phone, Repeat } from 'lucide-react';
import { deleteRequest } from '@/admin/actions';
import { DeleteButton } from '@/admin/ui/DeleteButton';
import { AdminPage } from '@/admin/ui/AdminPage';
import { formatDate, KINDS, STATUS_LABELS } from '@/admin/ui/requestLabels';
import { order } from '@/admin/ui/rise';
import { StatusPicker } from '@/admin/ui/StatusPicker';
import { telLink, whatsappLink, withCountry } from '@/data/links';
import { countSameSender, findRequest } from '@/server/admin';
import { requireUser } from '@/server/auth';
import { parseId } from '@/admin/parseId';

export const metadata: Metadata = { title: 'Demande' };

const CONTACT = 'inline-flex items-center gap-2 min-h-11 px-4 rounded-xl bg-orange text-petrol font-poppins font-semibold hover:bg-orange-light';

export default async function RequestPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const id = parseId((await params).id);
  const request = id && await findRequest(id);
  if (!request) notFound();
  const { kind, name, email, phone, status, data, created_at } = request;
  const digits = withCountry(phone);

  return (
    <AdminPage
      title={name}
      back={{ to: '/admin/demandes', label: 'Toutes les demandes' }}
      actions={<DeleteButton what="cette demande" action={deleteRequest.bind(null, request.id)} then="/admin/demandes" className="bg-white hover:bg-gray-light" />}
      stats={[
        { label: 'Type', value: KINDS[kind], icon: FileText },
        { label: 'État', value: STATUS_LABELS[status], icon: CircleDot, alert: status === 'nouvelle' },
        { label: 'Reçue le', value: formatDate(created_at), icon: CalendarDays },
        { label: 'Demandes de cette personne', value: await countSameSender(email), icon: Repeat },
      ]}
    >
      <section style={order(5)} className="rise shadow-sm bg-white rounded-xl p-5 sm:p-8 mb-6">
        <h2 className="text-xl text-petrol mb-4">Répondre</h2>
        <div className="flex flex-wrap gap-3 mb-4">
          {digits.length >= 8 && (
            <>
              <a href={telLink(digits)} className={CONTACT}><Phone size={20} /> Appeler</a>
              <a href={whatsappLink(digits, `Bonjour ${name}, merci pour votre demande à Koora Digital.`)} target="_blank" rel="noopener noreferrer" className={CONTACT}><MessageCircle size={20} /> WhatsApp</a>
            </>
          )}
          <a href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Votre demande à Koora Digital')}`} className={CONTACT}><Mail size={20} /> Email</a>
        </div>
        <p className="break-words">{phone && <>{phone}<br /></>}{email}</p>
      </section>

      <section style={order(6)} className="rise shadow-sm bg-white rounded-xl p-5 sm:p-8 mb-6">
        <h2 className="text-xl text-petrol mb-4">Sa demande</h2>
        <dl className="space-y-4">
          {Object.entries(data).map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-gray-dark">{label}</dt>
              <dd className="whitespace-pre-line break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section style={order(7)} className="rise shadow-sm bg-white rounded-xl p-5 sm:p-8 mb-6">
        <h2 className="text-xl text-petrol mb-4">Où en êtes-vous ?</h2>
        <StatusPicker id={request.id} status={status} />
      </section>

    </AdminPage>
  );
}
