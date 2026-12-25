'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { CalendarDays, Clock, Copy, GraduationCap, MapPin, Users, Wallet } from 'lucide-react';
import { formatDay, isPast } from '@/data/formations';
import { registrationPath } from '@/data/links';
import type { RegistrationCounts } from '@/server/admin';
import { Badge, ContentCard } from './ContentCard';
import { copyLink } from './copyLink';

export interface FormationInfo extends RegistrationCounts {
  slug: string;
  category: string;
  level: string;
  duration: string;
  startDate: string;
  place: string;
  /** 0 : pas de limite. */
  seats: number;
  popular: boolean;
  open: boolean;
  /** Ouverte, avec encore de la place. */
  canRegister: boolean;
}

interface FormationCardProps {
  id: number;
  title: string;
  detail: string;
  image: string;
  published: boolean;
  formation: FormationInfo;
  /** Boutons du bas. */
  children: ReactNode;
}

export const FormationCard = ({ id, title, detail, image, published, formation, children }: FormationCardProps) => {
  const { slug, category, level, duration, startDate, place, seats, popular, open, canRegister, total, fresh } = formation;
  const facts = [
    { icon: Wallet, label: 'Prix', value: detail },
    { icon: Clock, label: 'Durée', value: duration },
    { icon: CalendarDays, label: 'Date de début', value: startDate ? `${formatDay(startDate)}${isPast(startDate) ? ' (date passée)' : ''}` : 'Date à fixer' },
    { icon: MapPin, label: 'Lieu', value: place || 'Lieu à préciser' },
  ];

  return (
    <ContentCard
      href={`/admin/formations/${id}`}
      icon={GraduationCap}
      image={image}
      badges={(
        <>
          {!published && <Badge className="bg-gray-medium text-black">Cachée du site</Badge>}
          {!canRegister && <Badge>{open ? 'Complète' : 'Inscriptions fermées'}</Badge>}
          {!image && <Badge>Photo à ajouter</Badge>}
          {popular && <Badge className="bg-orange text-petrol">Populaire</Badge>}
        </>
      )}
      title={title}
      subtitle={`${category}, ${level.toLowerCase()}`}
      actions={children}
    >
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-2">
            <dt><Icon size={20} className="text-petrol" aria-hidden="true" /><span className="sr-only">{label}</span></dt>
            <dd className="min-w-0 break-words text-sm">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href={`/admin/formations/${id}/inscrits`} className="inline-flex items-center gap-2 min-h-11 font-medium text-petrol hover:underline">
          <Users size={20} />
          {total}{seats > 0 && ` sur ${seats}`} {total > 1 || seats > 1 ? 'inscrits' : 'inscrit'}
          {fresh > 0 && <span className="px-2 rounded-full bg-orange text-sm font-semibold">{fresh} à voir</span>}
          <span className="sr-only"> à {title}</span>
        </Link>
        <button type="button" onClick={() => copyLink(window.location.origin + registrationPath(slug))} className="inline-flex items-center gap-2 min-h-11 px-3 rounded-xl border-2 border-orange text-sm font-medium text-petrol transition-colors duration-200 cursor-pointer hover:bg-orange">
          <Copy size={20} /> Copier le lien<span className="sr-only"> d’inscription à {title}</span>
        </button>
      </div>
      {seats > 0 && (
        <div aria-hidden="true" className="h-2 mt-2 rounded-full bg-orange/15 overflow-hidden">
          <div className="h-full rounded-full bg-orange origin-left transition-[scale] duration-700" style={{ scale: `${Math.min(1, total / seats)} 1` }} />
        </div>
      )}
    </ContentCard>
  );
};
