'use client';

import { useRouter } from 'next/navigation';
import { Briefcase, Building2, MessageSquareQuote, User } from 'lucide-react';
import { StarPicker } from '@/components/forms/StarPicker';
import { Stars } from '@/components/ui/Stars';
import { describeAuthor } from '@/data/reviews';
import { saveContent } from '../actions';
import { SCHEMAS } from '../schema';
import type { Values } from '../validate';
import { Badge } from './ContentCard';
import { Toggle } from './Fields';
import { FieldShell } from './FieldShell';
import { PANEL, Preview, SPLIT, TextField } from './Panels';
import { PanelTitle } from './PanelTitle';
import { order } from './rise';
import { SaveBar } from './SaveBar';
import { useLiveForm } from './useLiveForm';

const LIST = '/admin/temoignages';
const [name, role, company, quote, stars] = SCHEMAS.temoignages.groups[0].fields;

interface TestimonialFormProps {
  id: number | null;
  values: Values;
  published: boolean;
}

/** Témoignage, avec la carte telle qu'elle sera sur la page d'accueil. */
export const TestimonialForm = ({ id, values, published }: TestimonialFormProps) => {
  const router = useRouter();
  const text = (key: string) => String(values[key] ?? '');
  const { form, live, refresh, errors, saving, submit, note } = useLiveForm(
    saveContent.bind(null, 'temoignages', id),
    { name: text('name'), role: text('role'), company: text('company'), quote: text('quote'), stars: text('stars'), published: published ? 'on' : '' },
    () => router.push(LIST),
  );
  const author = describeAuthor(live);

  return (
    <form ref={form} onSubmit={submit} onInput={refresh} noValidate>
      <section style={order(5)} className={PANEL}>
        <div className={SPLIT}>
          <div className="min-w-0 p-5 sm:p-8 space-y-5">
            <PanelTitle icon={MessageSquareQuote} title="Le témoignage" help="Ce que votre client pense de votre travail." />
            <FieldShell name="stars" label={stars.label} error={errors.stars} required group>
              <StarPicker name="stars" value={Number(live.stars)} onChange={refresh} />
            </FieldShell>
            <TextField field={quote} value={text('quote')} error={errors.quote} />
            <TextField field={name} value={text('name')} error={errors.name} icon={User} />
            <TextField field={role} value={text('role')} error={errors.role} icon={Briefcase} />
            <TextField field={company} value={text('company')} error={errors.company} icon={Building2} />
            <div className="pt-5 border-t border-gray-medium">
              <Toggle name="published" label="Visible sur le site" help="Désactivez pour préparer sans montrer aux visiteurs." defaultChecked={published} />
            </div>
          </div>
          <Preview>
            <div className="p-6 rounded-xl bg-white text-black shadow-lg">
              <Stars count={Number(live.stars)} />
              <p className="my-5 whitespace-pre-line break-words">« {live.quote.trim() || 'Son avis apparaîtra ici.'} »</p>
              <div className="pt-4 border-t border-gray-medium">
                <p className="font-poppins font-semibold text-petrol break-words">{live.name.trim() || 'Nom du client'}</p>
                {author && <p className="text-sm text-gray-dark break-words">{author}</p>}
              </div>
            </div>
            <div className="mt-5">
              {live.published
                ? <Badge className="bg-green/15 text-white">Visible sur la page d’accueil</Badge>
                : <Badge className="bg-gray-medium text-black">Caché du site</Badge>}
            </div>
          </Preview>
        </div>
      </section>
      <SaveBar saving={saving} uploading={false} cancelTo={LIST} note={note} />
    </form>
  );
};
