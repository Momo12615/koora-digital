'use client';

import { useTransition } from 'react';
import Link from 'next/link';
import { Check, Pencil, X } from 'lucide-react';
import { toast } from 'sonner';
import type { Review } from '@/server/admin';
import { deleteReview, dismissReview, publishReview, type Result } from '../actions';
import { DeleteButton } from './DeleteButton';

const ACTION = 'inline-flex items-center gap-2 min-h-11 px-3 rounded-xl text-sm font-medium text-petrol transition-colors duration-200 cursor-pointer disabled:opacity-50';

export const ReviewActions = ({ id, name, status, testimonial_id }: Pick<Review, 'id' | 'name' | 'status' | 'testimonial_id'>) => {
  const [pending, start] = useTransition();
  const run = (action: (id: number) => Promise<Result>, done: string) => start(async () => {
    try {
      const result = await action(id);
      if (result.ok) toast.success(done);
      else toast.error(result.message);
    } catch {
      toast.error('Le changement n’a pas été enregistré. Vérifiez votre connexion internet.');
    }
  });

  return (
    <div className="flex flex-wrap items-center gap-1" aria-busy={pending}>
      {testimonial_id === null
        ? (
          <button type="button" disabled={pending} onClick={() => run(publishReview, 'L’avis est affiché sur le site.')} className={`${ACTION} bg-orange hover:bg-orange-light`}>
            <Check size={20} /> Publier sur le site<span className="sr-only"> l’avis de {name}</span>
          </button>
        )
        : (
          <Link href={`/admin/temoignages/${testimonial_id}`} className={`${ACTION} hover:bg-orange/15`}>
            <Pencil size={20} /> Ouvrir le témoignage<span className="sr-only"> de {name}</span>
          </Link>
        )}
      {status === 'nouveau' && (
        <button type="button" disabled={pending} onClick={() => run(dismissReview, 'L’avis ne sera pas affiché.')} className={`${ACTION} hover:bg-orange/15`}>
          <X size={20} /> Ne pas publier<span className="sr-only"> l’avis de {name}</span>
        </button>
      )}
      <DeleteButton
        what={`l’avis de ${name}`}
        warning={testimonial_id === null ? undefined : 'Le témoignage créé à partir de cet avis reste dans « Témoignages ». Pour l’enlever du site, supprimez-le là-bas.'}
        action={deleteReview.bind(null, id)}
        className="text-sm"
      />
    </div>
  );
};
