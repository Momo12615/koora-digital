'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { CircleCheck, Send, Star } from 'lucide-react';
import { toast } from 'sonner';
import { describe, FieldShell } from '@/admin/ui/FieldShell';
import { Button } from '@/components/ui/Button';
import { QUOTE_MAX, QUOTE_MIN, type NewReview } from '@/data/reviews';
import { saveReview } from '@/server/saveReview';
import { Honeypot } from './Honeypot';
import { sendEmail } from './submitRequest';

const EMPTY_FORM: NewReview = { stars: 0, quote: '', name: '', role: '', company: '', contact: '', website: '' };
type Errors = Partial<Record<keyof NewReview, string>>;

const RATINGS = ['Très déçu', 'Déçu', 'Correct', 'Satisfait', 'Très satisfait'];

const FIELDS = [
  { name: 'name', label: 'Votre nom', autoComplete: 'name', placeholder: 'Ex : Amadou Diallo', required: true, help: undefined },
  { name: 'role', label: 'Votre fonction', autoComplete: 'organization-title', placeholder: 'Ex : Directeur', required: false, help: undefined },
  { name: 'company', label: 'Votre entreprise', autoComplete: 'organization', placeholder: 'Ex : Boutique Diallo', required: false, help: undefined },
  { name: 'contact', label: 'Téléphone ou email', autoComplete: 'off', placeholder: 'Ex : 614 00 00 00', required: false, help: 'Pour vous répondre. Il ne sera jamais affiché sur le site.' },
] as const;

const validate = ({ stars, quote, name }: NewReview): Errors => {
  const errors: Errors = {};
  if (!stars) errors.stars = 'Choisissez une note.';
  if (quote.trim().length < QUOTE_MIN) errors.quote = 'Écrivez votre avis en quelques mots.';
  if (!name.trim()) errors.name = 'Indiquez votre nom.';
  return errors;
};

export const ReviewForm = () => {
  const [data, setData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'editing' | 'sending' | 'done'>('editing');
  const [hovered, setHovered] = useState(0);
  const sending = useRef(false);

  const change = ({ target: { name, value } }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((prev) => ({ ...prev, [name]: name === 'stars' ? Number(value) : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const found = validate(data);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    sending.current = true;
    setState('sending');
    const saved = await saveReview(data).catch(() => false);
    // L'email prévient l'équipe ; il sert aussi de secours si l'enregistrement a échoué.
    const { name, role, company, contact, quote, stars, website } = data;
    const email = sendEmail(
      { name, email: '', phone: '', website, details: { Note: `${stars} sur 5`, Avis: quote, Fonction: role, Entreprise: company, Contact: contact } },
      `Avis de ${name.trim()}`,
    ).catch(() => false);
    if (saved || await email) {
      setState('done');
      return;
    }
    toast.error('Votre avis n\'est pas parti. Vérifiez votre connexion internet, puis réessayez.');
    sending.current = false;
    setState('editing');
  };

  if (state === 'done') {
    return (
      <div role="status" className="text-center py-6">
        <CircleCheck size={48} className="text-orange mx-auto mb-4" />
        <h2 className="text-2xl text-petrol mb-3">Merci pour votre avis</h2>
        <p className="mb-6">Merci {data.name.trim()}. Notre équipe va le lire avant de le publier sur le site.</p>
        <Button to="/" variant="secondary">Aller sur le site</Button>
      </div>
    );
  }

  const lit = hovered || data.stars;

  return (
    <form onSubmit={submit} noValidate className="relative space-y-5">
      <Honeypot value={data.website} onChange={change} />
      <FieldShell name="stars" label="Votre note" required group error={errors.stars}>
        <div className="flex flex-wrap items-center gap-x-3">
          <div className="flex -ml-2" onMouseLeave={() => setHovered(0)}>
            {RATINGS.map((rating, index) => {
              const value = index + 1;
              return (
                <label key={rating} onMouseEnter={() => setHovered(value)} className="p-2 rounded-xl cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-petrol">
                  <input type="radio" name="stars" value={value} checked={data.stars === value} onChange={change} className="sr-only" />
                  <Star size={32} aria-hidden="true" className={`transition-[scale,color,fill] duration-200 ${value <= lit ? 'fill-orange text-orange scale-110' : 'text-gray'}`} />
                  <span className="sr-only">{value} sur 5, {rating.toLowerCase()}</span>
                </label>
              );
            })}
          </div>
          <span aria-hidden="true" className="font-medium text-petrol">{lit > 0 && RATINGS[lit - 1]}</span>
        </div>
      </FieldShell>
      <FieldShell name="quote" label="Votre avis" required error={errors.quote}>
        <textarea
          id="quote"
          name="quote"
          rows={5}
          maxLength={QUOTE_MAX}
          placeholder="Qu'avons-nous fait pour vous ? Qu'est-ce qui vous a plu ?"
          value={data.quote}
          onChange={change}
          aria-required
          aria-invalid={Boolean(errors.quote)}
          aria-describedby={describe('quote', undefined, errors.quote)}
          className="field resize-y"
        />
      </FieldShell>
      {FIELDS.map(({ name, label, required, help, ...input }) => (
        <FieldShell key={name} name={name} label={label} required={required} help={help} error={errors[name]}>
          <input
            id={name}
            name={name}
            type="text"
            maxLength={200}
            {...input}
            value={data[name]}
            onChange={change}
            aria-required={required}
            aria-invalid={Boolean(errors[name])}
            aria-describedby={describe(name, help, errors[name])}
            className="field"
          />
        </FieldShell>
      ))}
      <Button type="submit" size="lg" disabled={state === 'sending'} className="w-full">
        {state === 'sending' ? 'Envoi en cours...' : 'Envoyer mon avis'} <Send size={16} />
      </Button>
    </form>
  );
};
