import Link from 'next/link';
import { ArrowRight, GraduationCap, Images, Inbox, Phone, UserPlus, Users } from 'lucide-react';
import { ActivityChart } from '@/admin/ui/ActivityChart';
import { AdminPage } from '@/admin/ui/AdminPage';
import { formatDate, KINDS } from '@/admin/ui/requestLabels';
import { order } from '@/admin/ui/rise';
import {
  countContents, countRegistrations, countRequests, getActivity, listNewRegistrations, listRequests,
} from '@/server/admin';
import { requireUser } from '@/server/auth';

const SHORTCUTS = [
  { href: '/admin/realisations/nouveau', label: 'Ajouter une réalisation', icon: Images },
  { href: '/admin/formations/nouveau', label: 'Ajouter une formation', icon: GraduationCap },
  { href: '/admin/equipe', label: 'Modifier l’équipe', icon: Users },
  { href: '/admin/infos', label: 'Changer mes coordonnées', icon: Phone },
];

const PANEL = 'rise bg-white rounded-xl shadow-sm p-5 sm:p-6';

interface PanelListProps {
  title: string;
  to: string;
  empty: string;
  items: { id: number; href: string; title: string; detail: string; date: Date }[];
  index: number;
}

const PanelList = ({ title, to, empty, items, index }: PanelListProps) => (
  <section style={order(index)} className={PANEL}>
    <div className="flex items-center justify-between gap-2 mb-2">
      <h2 className="text-xl text-petrol">{title}</h2>
      <Link href={to} className="inline-flex items-center gap-2 min-h-11 font-medium text-petrol hover:underline">Tout voir <ArrowRight size={20} /></Link>
    </div>
    {items.length ? (
      <ul className="divide-y divide-gray-medium">
        {items.map((item) => (
          <li key={item.id}>
            <Link href={item.href} className="block py-3 px-2 -mx-2 rounded-sm transition-colors duration-200 hover:bg-orange/15">
              <span className="block font-poppins font-semibold text-petrol">{item.title}</span>
              <span className="block truncate">{item.detail}</span>
              <span className="block text-sm text-gray-dark">{formatDate(item.date)}</span>
            </Link>
          </li>
        ))}
      </ul>
    ) : <p className="py-3 text-gray-dark">{empty}</p>}
  </section>
);

export default async function Dashboard() {
  const user = await requireUser();
  const [counts, registrations, contents, days, requests, people] = await Promise.all([
    countRequests(), countRegistrations(), countContents(), getActivity(), listRequests('nouvelle', 4), listNewRegistrations(4),
  ]);
  const all = [...registrations.values()];
  const fresh = all.reduce((sum, item) => sum + item.fresh, 0);

  return (
    <AdminPage
      title={`Bonjour ${user.name}`}
      intro="Voici ce qui se passe sur votre site."
      stats={[
        { label: 'Nouvelles demandes', value: counts.nouvelle, icon: Inbox, to: '/admin/demandes?etat=nouvelle', alert: counts.nouvelle > 0, hint: 'Devis et messages' },
        { label: 'Inscrits à voir', value: fresh, icon: UserPlus, to: '/admin/formations', alert: fresh > 0, hint: `${all.reduce((sum, item) => sum + item.total, 0)} inscrits au total` },
        { label: 'Formations en ligne', value: contents.get('formations')?.visible ?? 0, icon: GraduationCap, to: '/admin/formations' },
        { label: 'Réalisations en ligne', value: contents.get('realisations')?.visible ?? 0, icon: Images, to: '/admin/realisations' },
      ]}
    >
      <section style={order(5)} className={`${PANEL} mb-6`}>
        <h2 className="text-xl text-petrol mb-4">Activité des 30 derniers jours</h2>
        <ActivityChart days={days} />
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <PanelList
          index={6}
          title="Derniers inscrits à voir"
          to="/admin/formations"
          empty="Personne n’attend de réponse."
          items={people.map(({ id, name, formation, formation_id, created_at }) => ({ id, href: `/admin/formations/${formation_id}/inscrits`, title: name, detail: formation, date: created_at }))}
        />
        <PanelList
          index={7}
          title="Nouvelles demandes"
          to="/admin/demandes"
          empty="Aucune nouvelle demande."
          items={requests.map(({ id, name, kind, data, created_at }) => ({ id, href: `/admin/demandes/${id}`, title: name, detail: data.Services ?? data.Sujet ?? KINDS[kind], date: created_at }))}
        />
      </div>

      <h2 style={order(8)} className="rise text-xl text-petrol mb-4">Raccourcis</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {SHORTCUTS.map(({ href, label, icon: Icon }, index) => (
          <li key={href} style={order(index + 9)} className="rise">
            <Link href={href} className="group h-full flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border-2 border-transparent transition-[border-color,translate,box-shadow] duration-200 hover:border-orange hover:-translate-y-1 hover:shadow-md font-poppins text-sm font-semibold text-petrol">
              <span className="p-2 rounded-xl bg-orange transition-[scale] duration-200 group-hover:scale-110"><Icon size={20} /></span> {label}
            </Link>
          </li>
        ))}
      </ul>
    </AdminPage>
  );
}
