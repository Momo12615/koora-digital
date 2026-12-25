import type { Metadata } from 'next';
import { MonitorSmartphone, Users } from 'lucide-react';
import { AdminPage } from '@/admin/ui/AdminPage';
import { Avatar } from '@/admin/ui/Avatar';
import { PasswordPanel } from '@/admin/ui/PasswordPanel';
import { PeoplePanel } from '@/admin/ui/PeoplePanel';
import { order } from '@/admin/ui/rise';
import { requireUser, type AdminUser } from '@/server/auth';
import { query } from '@/server/db';

export const metadata: Metadata = { title: 'Mon compte' };

const PANEL = 'rise shadow-sm bg-white rounded-xl mb-6';
const dayFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Africa/Conakry' });

export default async function AccountPage() {
  const user = await requireUser();
  const [users, [{ devices }]] = await Promise.all([
    query<AdminUser & { created_at: Date }>('SELECT id, name, email, created_at FROM admin_users ORDER BY id'),
    query<{ devices: number }>('SELECT count(*)::int AS devices FROM admin_sessions WHERE user_id = $1 AND expires_at > now()', [user.id]),
  ]);
  const people = users.map(({ id, name, email, created_at }) => ({ id, name, email, since: dayFormat.format(created_at) }));

  return (
    <AdminPage
      title="Mon compte"
      intro="Votre mot de passe et les personnes qui gèrent le site avec vous."
      lead={(
        <div style={order(1)} className="rise h-full flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-xl bg-white shadow-sm">
          <Avatar name={user.name} size="lg" />
          <div className="min-w-0">
            <p className="text-sm text-gray-dark">Vous êtes connecté</p>
            <p className="font-poppins font-bold text-xl text-petrol break-words">{user.name}</p>
            <p className="text-sm break-words">{user.email}</p>
          </div>
        </div>
      )}
      stats={[
        { label: 'Personnes qui gèrent le site', value: users.length, icon: Users },
        { label: 'Mes connexions ouvertes', value: devices, icon: MonitorSmartphone, hint: 'Téléphones et ordinateurs' },
      ]}
    >
      <section aria-label="Mot de passe" style={order(3)} className={`${PANEL} overflow-hidden`}>
        <PasswordPanel />
      </section>
      <section aria-labelledby="personnes" style={order(4)} className={`${PANEL} p-5 sm:p-8`}>
        <h2 id="personnes" className="text-xl text-petrol">Personnes qui gèrent le site</h2>
        <p className="mt-1 mb-6 text-gray-dark">Chaque personne peut tout modifier. Donnez un compte seulement à des personnes de confiance.</p>
        <PeoplePanel people={people} currentId={user.id} />
      </section>
    </AdminPage>
  );
}
