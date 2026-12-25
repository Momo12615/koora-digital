import Link from 'next/link';
import { FileText, Heart, Users } from 'lucide-react';
import { order } from './rise';

const TABS = [
  { key: 'textes', label: 'Textes de la page', href: '/admin/presentation', icon: FileText },
  { key: 'valeurs', label: 'Nos valeurs', href: '/admin/valeurs', icon: Heart },
  { key: 'equipe', label: 'Équipe', href: '/admin/equipe', icon: Users },
] as const;

/** Les trois parties de la page Présentation du site. */
export const PresentationTabs = ({ active }: { active: (typeof TABS)[number]['key'] }) => (
  <nav aria-label="Page Présentation" style={order(4)} className="rise flex flex-wrap gap-2 mb-6">
    {TABS.map(({ key, label, href, icon: Icon }) => (
      <Link
        key={key}
        href={href}
        aria-current={key === active ? 'page' : undefined}
        className={`flex items-center gap-2 min-h-11 px-5 rounded-full font-poppins font-semibold text-petrol shadow-sm transition-colors duration-200 ${key === active ? 'bg-orange' : 'bg-white hover:bg-orange/15'}`}
      >
        <Icon size={20} aria-hidden="true" /> {label}
      </Link>
    ))}
  </nav>
);
