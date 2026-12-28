'use client';

import { useDeferredValue, useState, useTransition, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Search } from 'lucide-react';
import { getIcon } from '@/data/icons';
import type { ContentType } from '@/data/types';
import { deleteContent } from '../actions';
import { Badge } from './ContentCard';
import { DeleteButton } from './DeleteButton';
import { FormationCard, type FormationInfo } from './FormationCard';
import { MemberCard, type MemberInfo } from './MemberCard';
import { QuoteCard } from './QuoteCard';
import { order } from './rise';
import { ServiceCard, type ServiceInfo } from './ServiceCard';
import { useListActions } from './useListActions';

export interface Row {
  id: number;
  title: string;
  detail: string;
  image: string;
  icon: string;
  published: boolean;
  /** Pour les formations seulement. */
  formation: FormationInfo | null;
  /** Pour les services seulement. */
  service: ServiceInfo | null;
  /** Pour l'équipe seulement. */
  member: MemberInfo | null;
  /** Pour les témoignages seulement. */
  testimonial: { quote: string; stars: number } | null;
}

const FILTERS: { label: string; match: (row: Row) => boolean; formations?: boolean }[] = [
  { label: 'Tout', match: () => true },
  { label: 'Visibles', match: (row) => row.published },
  { label: 'Cachés', match: (row) => !row.published },
  { label: 'Inscriptions ouvertes', match: (row) => row.formation?.canRegister === true, formations: true },
  { label: 'Inscriptions fermées', match: (row) => row.formation?.canRegister === false, formations: true },
];

const ACTION = 'inline-flex items-center justify-center gap-2 min-w-11 min-h-11 px-3 rounded-xl text-sm font-medium text-petrol transition-colors duration-200 cursor-pointer hover:bg-orange/15 disabled:opacity-30 disabled:cursor-default disabled:hover:bg-transparent';

const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

interface ContentListProps {
  type: ContentType;
  /** « cette formation » */
  one: string;
  rows: Row[];
}

export const ContentList = ({ type, one, rows }: ContentListProps) => {
  const { shown, pending, move, publish } = useListActions(type, rows);
  const [filter, setFilter] = useState(FILTERS[0]);
  const [text, setText] = useState('');
  const [, startFiltering] = useTransition();
  const search = plain(useDeferredValue(text).trim());

  const visible = shown.filter((row) => filter.match(row) && plain(`${row.title} ${row.detail} ${row.testimonial?.quote ?? ''}`).includes(search));
  const complete = visible.length === shown.length;
  const isFormations = type === 'formations';
  const asCards = isFormations || type === 'services' || type === 'equipe' || type === 'temoignages';

  const firstVisible = shown.find(({ published }) => published)?.id;

  const renderActions = (row: Row, index: number) => {
    const { id, title, published, formation } = row;
    const people = formation ? formation.total + formation.cancelled : 0;
    return (
      <div className="flex flex-wrap items-center gap-x-1">
        {/* L'ordre n'a de sens que sur la liste entière. */}
        {complete && (
          <>
            <button type="button" aria-label={`Placer ${title} avant`} title="Placer avant" disabled={index === 0 || pending} onClick={() => move(id, -1)} className={ACTION}><ArrowUp size={20} /></button>
            <button type="button" aria-label={`Placer ${title} après`} title="Placer après" disabled={index === shown.length - 1 || pending} onClick={() => move(id, 1)} className={ACTION}><ArrowDown size={20} /></button>
          </>
        )}
        <button type="button" disabled={pending} onClick={() => publish(id, !published)} className={ACTION}>
          {published ? <EyeOff size={20} /> : <Eye size={20} />} {published ? 'Cacher' : 'Montrer'}<span className="sr-only"> {title}</span>
        </button>
        <Link href={`/admin/${type}/${id}`} className={ACTION}><Pencil size={20} /> Modifier<span className="sr-only"> {title}</span></Link>
        <DeleteButton
          what={`« ${title} »`}
          warning={people ? `${people > 1 ? `Ses ${people} inscrits seront supprimés` : 'Son inscrit sera supprimé'} aussi. Pour garder la liste, cachez plutôt ${one}.` : undefined}
          action={() => deleteContent(type, id, people)}
          className="text-sm"
        />
      </div>
    );
  };

  return (
    <>
      <div style={order(5)} className="rise flex flex-wrap items-center gap-3 mb-6">
        <div role="group" aria-label="Filtrer la liste" className="flex flex-wrap gap-2">
          {FILTERS.filter(({ formations }) => !formations || isFormations).map((item) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={filter === item}
              onClick={() => startFiltering(() => setFilter(item))}
              className={`min-h-11 px-4 rounded-full font-poppins text-sm font-semibold text-petrol shadow-sm transition-colors duration-200 cursor-pointer ${filter === item ? 'bg-orange' : 'bg-white hover:bg-orange/15'}`}
            >
              {item.label} <span className="ml-1 font-inter font-medium">{shown.filter(item.match).length}</span>
            </button>
          ))}
        </div>
        <label className="relative w-full sm:w-64 sm:ml-auto">
          <span className="sr-only">Chercher dans la liste</span>
          <Search size={20} aria-hidden="true" className="absolute left-3 top-3 text-gray" />
          <input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder="Chercher" className="field pl-11!" />
        </label>
      </div>

      {visible.length === 0 && <p role="status" className="rise bg-white rounded-xl shadow-sm p-6">Aucun résultat. Changez le filtre ou la recherche.</p>}
      <ul className={asCards ? 'grid grid-cols-1 xl:grid-cols-2 gap-6' : 'space-y-3'} aria-busy={pending}>
        {visible.map((row, index) => {
          const { id, title, detail, image, icon, published, formation, service, member, testimonial } = row;
          const Icon = getIcon(icon);
          return (
            <ViewTransition key={id} default="none" update="item" enter="item-in" exit="item-out">
              <li style={order(index + 6)} className="rise h-full">
                {formation && <FormationCard {...row} formation={formation}>{renderActions(row, index)}</FormationCard>}
                {service && <ServiceCard {...row} service={service}>{renderActions(row, index)}</ServiceCard>}
                {member && <MemberCard {...row} member={member} first={id === firstVisible}>{renderActions(row, index)}</MemberCard>}
                {testimonial && (
                  <QuoteCard
                    name={title}
                    detail={detail}
                    {...testimonial}
                    badges={published
                      ? id === firstVisible && <Badge className="bg-orange text-petrol">En premier sur le site</Badge>
                      : <Badge className="bg-gray-medium text-black">Caché du site</Badge>}
                  >
                    {renderActions(row, index)}
                  </QuoteCard>
                )}
                {!formation && !service && !member && !testimonial && (
                  <article className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-4 rounded-xl bg-white shadow-sm border-2 border-transparent transition-[border-color,box-shadow] duration-200 hover:border-orange hover:shadow-md">
                    <Link href={`/admin/${type}/${id}`} className="group flex items-center gap-4 min-w-0 basis-64 grow">
                      <span className={`relative size-16 shrink-0 rounded-xl overflow-hidden bg-orange/15 text-petrol flex items-center justify-center ${published ? '' : 'opacity-50'}`}>
                        {image
                          ? <Image src={image} alt="" fill sizes="64px" className="object-cover transition-[scale] duration-300 group-hover:scale-110" />
                          : icon ? <Icon size={24} /> : <span className="font-poppins font-bold text-xl">{title.charAt(0)}</span>}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-poppins font-semibold text-petrol group-hover:underline">{title}</span>
                        <span className="block text-sm text-gray-dark line-clamp-2">
                          {detail}{!published && <span className="ml-2 px-2 py-0.5 rounded-full bg-gray-medium text-black">Caché</span>}
                        </span>
                      </span>
                    </Link>
                    {renderActions(row, index)}
                  </article>
                )}
              </li>
            </ViewTransition>
          );
        })}
      </ul>
    </>
  );
};
