import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { initials } from '@/data/people';
import type { Entry } from '@/data/types';
import { Card } from './Card';

const NETWORKS = [{ key: 'linkedin', label: 'LinkedIn' }, { key: 'facebook', label: 'Facebook' }] as const;

/** Personne de l'équipe ; `featured` : portrait et texte côte à côte. */
export const MemberCard = ({ member, featured = false }: { member: Entry<'equipe'>; featured?: boolean }) => {
  const networks = NETWORKS.filter(({ key }) => member[key]);

  return (
    <Card
      padding="p-0"
      className={`group h-full overflow-hidden flex flex-col ${featured ? 'md:flex-row max-w-4xl mx-auto' : ''}`}
    >
      <div className={`relative shrink-0 overflow-hidden bg-petrol bg-grid ${featured ? 'h-80 md:h-auto md:min-h-96 md:w-2/5' : 'h-80'}`}>
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes={featured ? '(min-width: 768px) 360px, 100vw' : '(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw'}
            className="object-cover object-top transition-[scale] duration-700 group-hover:scale-105"
          />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center size-40 rounded-full border-2 border-orange text-white font-poppins font-bold text-5xl transition-[scale] duration-700 group-hover:scale-110">
              {initials(member.name)}
            </span>
          </span>
        )}
      </div>
      <div className={`flex-1 flex flex-col p-6 ${featured ? 'md:p-10 md:justify-center' : ''}`}>
        <h3 className={`font-bold text-petrol ${featured ? 'text-2xl md:text-[32px]' : 'text-2xl'}`}>{member.name}</h3>
        <p className="font-poppins text-sm font-semibold text-gray mt-1">{member.role}</p>
        <span aria-hidden="true" className="block h-0.5 w-10 my-4 bg-orange origin-left transition-[scale] duration-300 group-hover:scale-x-200" />
        <p>{member.bio}</p>
        {networks.length > 0 && (
          <ul className={`flex flex-wrap gap-x-6 pt-4 ${featured ? '' : 'mt-auto'}`}>
            {networks.map(({ key, label }) => (
              <li key={key}>
                <a
                  href={member[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} de ${member.name}`}
                  className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-petrol hover:underline decoration-orange decoration-2 underline-offset-4"
                >
                  {label} <ExternalLink size={16} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
};
