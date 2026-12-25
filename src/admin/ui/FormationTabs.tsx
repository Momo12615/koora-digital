import Link from 'next/link';
import { registrationPath } from '@/data/links';
import { countRegistrations } from '@/server/admin';
import { siteUrl } from '@/server/siteUrl';
import { order } from './rise';
import { ShareLink } from './ShareLink';

interface FormationTabsProps {
  id: number;
  slug: string;
  active: 'modifier' | 'inscrits';
}

/** Lien à partager et onglets d'une formation. */
export const FormationTabs = async ({ id, slug, active }: FormationTabsProps) => {
  const [url, counts] = await Promise.all([siteUrl(registrationPath(slug)), countRegistrations()]);
  const tabs = [
    { key: 'modifier', label: 'Modifier', href: `/admin/formations/${id}` },
    { key: 'inscrits', label: `Inscrits (${counts.get(id)?.total ?? 0})`, href: `/admin/formations/${id}/inscrits` },
  ];

  return (
    <>
      <ShareLink
        url={url}
        title="Lien d’inscription"
        help="Envoyez ce lien : les personnes s’inscrivent seules et apparaissent dans « Inscrits »."
        message="Inscrivez-vous à notre formation :"
      />
      <nav aria-label="Cette formation" style={order(6)} className="rise flex gap-2 mb-6">
        {tabs.map(({ key, label, href }) => (
          <Link
            key={key}
            href={href}
            aria-current={key === active ? 'page' : undefined}
            className={`flex items-center min-h-11 px-5 rounded-full font-poppins font-semibold text-petrol shadow-sm transition-colors duration-200 ${key === active ? 'bg-orange' : 'bg-white hover:bg-orange/15'}`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
};
