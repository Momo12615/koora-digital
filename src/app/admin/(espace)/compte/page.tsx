import type { Metadata } from 'next';
import { MonitorSmartphone, Users } from 'lucide-react';
import { deleteUser } from '@/admin/actions';
import { AdminPage } from '@/admin/ui/AdminPage';
import { AddUserForm, PasswordForm } from '@/admin/ui/AccountForms';
import { DeleteButton } from '@/admin/ui/DeleteButton';
import { order } from '@/admin/ui/rise';
import { requireUser, type AdminUser } from '@/server/auth';
import { query } from '@/server/db';

export const metadata: Metadata = { title: 'Mon compte' };

const PANEL = 'rise shadow-sm bg-white rounded-xl p-5 sm:p-8 mb-6';

export default async function AccountPage() {
  const user = await requireUser();
  const [users, [{ devices }]] = await Promise.all([
    query<AdminUser>('SELECT id, name, email FROM admin_users ORDER BY id'),
    query<{ devices: number }>('SELECT count(*)::int AS devices FROM admin_sessions WHERE user_id = $1 AND expires_at > now()', [user.id]),
  ]);
  return (
    <AdminPage
      title="Mon compte"
      intro={`Vous êtes connecté avec ${user.email}.`}
      stats={[
        { label: 'Personnes qui gèrent le site', value: users.length, icon: Users },
        { label: 'Mes connexions ouvertes', value: devices, icon: MonitorSmartphone, hint: 'Changer le mot de passe ferme les autres' },
      ]}
    >
      <section style={order(3)} className={PANEL}>
        <h2 className="text-xl text-petrol mb-6">Changer mon mot de passe</h2>
        <div className="max-w-md"><PasswordForm /></div>
      </section>
      <section style={order(4)} className={PANEL}>
        <h2 className="text-xl text-petrol">Personnes qui gèrent le site</h2>
        <p className="mt-1 mb-4 text-gray-dark">Chaque personne peut tout modifier. Donnez un compte seulement à des personnes de confiance.</p>
        <ul className="divide-y divide-gray-medium mb-8">
          {users.map(({ id, name, email }) => (
            <li key={id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <span className="min-w-0"><span className="block font-medium text-petrol">{name}</span><span className="block text-sm break-words">{email}</span></span>
              {id === user.id ? <span className="text-sm text-gray-dark">C’est vous</span> : <DeleteButton what={`le compte de ${name}`} action={deleteUser.bind(null, id)} />}
            </li>
          ))}
        </ul>
        <h3 className="text-lg text-petrol mb-4">Ajouter une personne</h3>
        <div className="max-w-md"><AddUserForm /></div>
      </section>
    </AdminPage>
  );
}
