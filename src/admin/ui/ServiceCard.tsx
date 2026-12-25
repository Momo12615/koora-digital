import type { ReactNode } from 'react';
import Link from 'next/link';
import { Check, ExternalLink, FileText } from 'lucide-react';
import { getIcon } from '@/data/icons';
import { Badge, ContentCard } from './ContentCard';

export interface ServiceInfo {
  summary: string;
  included: string[];
  /** Demandes de devis qui citent ce service. */
  quotes: number;
  url: string;
}

interface ServiceCardProps {
  id: number;
  title: string;
  detail: string;
  icon: string;
  published: boolean;
  service: ServiceInfo;
  children: ReactNode;
}

const SHOWN = 4;

export const ServiceCard = ({ id, title, detail, icon, published, service, children }: ServiceCardProps) => {
  const { summary, included, quotes, url } = service;
  const others = included.length - SHOWN;

  return (
    <ContentCard
      href={`/admin/services/${id}`}
      icon={getIcon(icon)}
      badges={!published && <Badge className="bg-gray-medium text-black">Caché du site</Badge>}
      title={title}
      subtitle={detail}
      actions={children}
    >
      <p className="mb-4">{summary}</p>
      <ul aria-label="Ce qui est inclus" className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-4 text-sm">
        {included.slice(0, SHOWN).map((item) => (
          <li key={item} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-orange" /> <span className="min-w-0 break-words">{item}</span></li>
        ))}
        {others > 0 && <li className="text-gray-dark">et {others} autre{others > 1 && 's'}</li>}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4">
        <Link href="/admin/demandes" className="inline-flex items-center gap-2 min-h-11 font-medium text-petrol hover:underline">
          <FileText size={20} /> {quotes ? `${quotes} ${quotes > 1 ? 'devis demandés' : 'devis demandé'}` : 'Aucun devis demandé'}
          <span className="sr-only"> pour {title}</span>
        </Link>
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 font-medium text-petrol hover:underline">
            <ExternalLink size={20} /> Ouvrir son site<span className="sr-only"> : {title}</span>
          </a>
        )}
      </div>
    </ContentCard>
  );
};
