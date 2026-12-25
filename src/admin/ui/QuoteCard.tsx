import type { ReactNode } from 'react';
import { Stars } from '@/components/ui/Stars';
import { initials } from '@/data/people';

interface QuoteCardProps {
  name: string;
  /** Fonction et entreprise. */
  detail: string;
  quote: string;
  stars: number;
  badges?: ReactNode;
  /** Date et contact, pour un avis reçu. */
  footer?: ReactNode;
  /** Boutons du bas. */
  children: ReactNode;
}

/** Avis d'un client : témoignage affiché sur le site, ou avis reçu. */
export const QuoteCard = ({ name, detail, quote, stars, badges, footer, children }: QuoteCardProps) => (
  <article className="h-full flex flex-col rounded-xl bg-white shadow-sm border-2 border-transparent transition-[border-color,box-shadow] duration-200 hover:border-orange hover:shadow-md">
    <div className="flex-1 flex flex-col p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 min-h-8">
        <Stars count={stars} size={20} />
        {badges && <span className="flex flex-wrap gap-2">{badges}</span>}
      </div>
      <p className="mb-5 whitespace-pre-line break-words">« {quote} »</p>
      <div className="mt-auto flex items-center gap-3">
        <span aria-hidden="true" className="size-12 shrink-0 rounded-full bg-petrol text-orange flex items-center justify-center font-poppins font-bold">{initials(name)}</span>
        <div className="min-w-0">
          <h2 className="text-base text-petrol break-words">{name}</h2>
          {detail && <p className="text-sm text-gray-dark break-words">{detail}</p>}
        </div>
      </div>
      {footer && <div className="mt-4 text-sm text-gray-dark break-words">{footer}</div>}
    </div>
    <div className="px-3 py-2 border-t border-gray-medium">{children}</div>
  </article>
);
