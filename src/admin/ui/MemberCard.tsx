import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { initials } from '@/data/people';
import { Badge } from './ContentCard';

export interface MemberInfo {
  bio: string;
  linkedin: string;
  facebook: string;
}

interface MemberCardProps {
  id: number;
  title: string;
  detail: string;
  image: string;
  published: boolean;
  member: MemberInfo;
  /** Première personne de la liste, affichée en grand sur le site. */
  first: boolean;
  children: ReactNode;
}

/** « https://linkedin.com » seul ne mène à aucun profil. */
const isProfile = (url: string) => URL.canParse(url) && new URL(url).pathname.length > 1;

export const MemberCard = ({ id, title, detail, image, published, member, first, children }: MemberCardProps) => {
  const { bio, linkedin, facebook } = member;
  const networks = [{ name: 'LinkedIn', url: linkedin }, { name: 'Facebook', url: facebook }].filter(({ url }) => url);

  return (
    <article className="group h-full flex flex-col rounded-xl bg-white shadow-sm border-2 border-transparent overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-orange hover:shadow-md">
      <div className="flex-1 flex">
        <Link href={`/admin/equipe/${id}`} aria-label={`Modifier ${title}`} className={`relative w-28 sm:w-44 min-h-60 shrink-0 overflow-hidden bg-petrol bg-grid ${published ? '' : 'opacity-50'}`}>
          {image
            ? <Image src={image} alt="" fill sizes="(min-width: 640px) 176px, 112px" className="object-cover object-top transition-[scale] duration-500 group-hover:scale-105" />
            : <span className="absolute inset-0 flex items-center justify-center font-poppins font-bold text-4xl sm:text-5xl text-orange transition-[scale] duration-500 group-hover:scale-110">{initials(title)}</span>}
        </Link>
        <div className="min-w-0 flex-1 flex flex-col p-4 sm:p-5">
          <div className="flex flex-wrap gap-2 mb-3 empty:hidden">
            {first && <Badge className="bg-orange text-petrol">En grand sur le site</Badge>}
            {!published && <Badge className="bg-gray-medium text-black">Caché du site</Badge>}
            {!image && <Badge className="bg-orange/15 text-petrol">Photo à ajouter</Badge>}
          </div>
          <h2 className="text-xl text-petrol break-words">{title}</h2>
          <p className="mb-3 text-sm font-medium text-gray-dark">{detail}</p>
          <p className="mb-3 text-sm line-clamp-3">{bio}</p>
          {networks.length > 0 && (
            <ul className="mt-auto flex flex-wrap gap-x-4 text-sm">
              {networks.map(({ name, url }) => (
                <li key={name} className="min-h-8 flex items-center">
                  {isProfile(url)
                    ? <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-petrol hover:underline">{name} <ExternalLink size={16} /></a>
                    : <span className="text-gray-dark">{name} : adresse à compléter</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="px-3 py-2 border-t border-gray-medium">{children}</div>
    </article>
  );
};
