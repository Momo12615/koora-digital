import { MessageSquareHeart, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Stars } from '@/components/ui/Stars';
import { CopyLinkButton } from './CopyLinkButton';
import { PanelTitle } from './PanelTitle';
import { order } from './rise';

/** Répartition des notes, et rappel du lien à envoyer aux clients. */
export const TestimonialsSummary = ({ stars, reviewUrl }: { stars: number[]; reviewUrl: string }) => {
  const total = stars.length;
  const average = stars.reduce((sum, value) => sum + value, 0) / (total || 1);

  return (
    <section style={order(5)} className="rise grid lg:grid-cols-2 xl:grid-cols-[1fr_400px] mb-6 rounded-xl bg-white shadow-sm overflow-clip">
      <div className="p-5 sm:p-8">
        <PanelTitle icon={Star} title="Les notes de vos clients" help="Tous les témoignages, visibles ou cachés." />
        <div className="flex flex-wrap items-center gap-x-10 gap-y-5 mt-6">
          <div>
            <p className="font-poppins font-bold text-petrol text-5xl">{total ? average.toFixed(1).replace('.', ',') : '–'}</p>
            <p className="mt-1 mb-2 text-sm text-gray-dark">Moyenne sur 5</p>
            {total > 0 && <Stars count={Math.round(average)} size={20} />}
          </div>
          <ul aria-label="Nombre de témoignages par note" className="grow basis-56 space-y-2 text-sm">
            {[5, 4, 3, 2, 1].map((note) => {
              const count = stars.filter((value) => value === note).length;
              return (
                <li key={note} className="flex items-center gap-3">
                  <span className="w-20 shrink-0 text-petrol font-medium">{note} étoile{note > 1 && 's'}</span>
                  <span aria-hidden="true" className="h-2 grow rounded-full bg-gray-medium overflow-hidden">
                    <span className="block h-full rounded-full bg-orange" style={{ width: `${(count / (total || 1)) * 100}%` }} />
                  </span>
                  <span className="w-6 shrink-0 text-right font-medium">{count}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="relative overflow-hidden flex flex-col p-5 sm:p-8 bg-petrol bg-grid text-white">
        <MessageSquareHeart size={128} strokeWidth={1} aria-hidden="true" className="absolute -right-4 -bottom-6 text-white/15" />
        <h2 className="relative text-lg">Recevez plus d’avis</h2>
        <p className="relative mt-2 mb-6 text-white/90">Envoyez le lien à vos clients. Vous lisez leur avis, puis vous le publiez ici en un clic.</p>
        <div className="relative mt-auto flex flex-wrap gap-3">
          <CopyLinkButton url={reviewUrl} />
          <Button to="/admin/avis" variant="secondaryOnDark">Voir les avis reçus</Button>
        </div>
      </div>
    </section>
  );
};
