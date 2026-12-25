import { ViewTransition, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { StatCards, type Stat } from './StatCards';

interface AdminPageProps {
  title: string;
  intro?: ReactNode;
  back?: { to: string; label: string };
  /** Boutons à droite du titre. */
  actions?: ReactNode;
  stats?: Stat[];
  /** Grande carte placée avant les chiffres. */
  lead?: ReactNode;
  children: ReactNode;
}

/** Page du back-office : bandeau, chiffres, contenu. L'ancienne page s'efface pendant que la nouvelle monte bloc par bloc. */
export const AdminPage = ({ title, intro, back, actions, stats, lead, children }: AdminPageProps) => (
  <ViewTransition exit="page-out" default="none">
    <div>
      <div className="relative overflow-hidden bg-petrol bg-grid text-white px-4 sm:px-8 pt-8 pb-28">
        <span aria-hidden="true" className="hidden sm:block absolute -right-24 -top-44 size-96 rounded-full border border-white/15">
          <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-orange" />
        </span>
        <div className="relative max-w-6xl mx-auto rise">
          {back && (
            <Link href={back.to} className="inline-flex items-center gap-2 min-h-11 font-medium hover:underline">
              <ArrowLeft size={20} /> {back.label}
            </Link>
          )}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="min-w-0 text-[32px] break-words">{title}</h1>
            {actions}
          </div>
          {intro && <p className="mt-2 max-w-2xl text-white/90">{intro}</p>}
        </div>
      </div>
      <div className="relative -mt-20 px-4 sm:px-8 pb-10">
        <div className="max-w-6xl mx-auto">
          {stats && <StatCards stats={stats} lead={lead} />}
          {children}
        </div>
      </div>
    </div>
  </ViewTransition>
);
