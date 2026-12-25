import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Entry } from '@/data/types';
import { Block } from '@/animations/Block';
import { ProjectVisual } from './ProjectVisual';

/**
 * Projet du portfolio ; toute la carte mène à une demande du même type.
 * `featured` : visuel et texte côte à côte sur grand écran.
 */
export const PortfolioCard = ({ item, featured = false }: { item: Entry<'realisations'>; featured?: boolean }) => (
    <Block effect="card" className="h-full">
      <article className={`group relative h-full flex flex-col ${featured ? 'lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center' : ''}`}>
        <ProjectVisual
          item={item}
          className={`rounded-xl h-64 sm:h-80 shrink-0 ${featured ? 'lg:col-span-7 lg:h-[460px]' : 'lg:h-[400px]'}`}
        />

        <div className={`pt-6 flex-1 flex flex-col ${featured ? 'lg:col-span-5 lg:pt-0' : ''}`}>
          <p className="text-sm text-gray-dark mb-2">
            <span className="font-poppins font-semibold text-petrol">{item.category}</span>
            <span aria-hidden="true" className="inline-block w-6 h-0.5 bg-orange align-middle mx-3" />
            {item.year}
          </p>
          <div className="flex items-start justify-between gap-4">
            <h3 className={`font-bold text-petrol text-2xl ${featured ? 'lg:text-[32px]' : ''}`}>
              <Link
                href={item.service ? `/devis?service=${item.service}` : '/devis'}
                aria-label={`${item.title} : demander un projet similaire`}
                className="after:absolute after:inset-0 after:rounded-xl"
              >
                {item.title}
              </Link>
            </h3>
            <span
              aria-hidden="true"
              className="shrink-0 w-12 h-12 -mt-1 -mb-3 rounded-full border-2 border-orange text-petrol flex items-center justify-center transition-[background-color,rotate] duration-300 group-hover:bg-orange group-hover:rotate-45"
            >
              <ArrowUpRight size={24} />
            </span>
          </div>
          {item.subtitle && <p className="font-poppins font-semibold text-gray mt-1">{item.subtitle}</p>}
          <p className="mt-3 max-w-xl">{item.description}</p>
          <p className="mt-4 text-sm text-gray-dark">
            <span className="font-semibold text-petrol">Client :</span> {item.client}
          </p>
          <ul className="flex flex-wrap gap-2 mt-4">
            {item.tags.map((tag) => (
              <li key={tag} className="text-sm text-petrol border border-petrol/20 px-3 py-1 rounded-full">{tag}</li>
            ))}
          </ul>
        </div>
      </article>
    </Block>
);
