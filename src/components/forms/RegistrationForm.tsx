'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { CircleCheck, MessageCircle, Send, Users } from 'lucide-react';
import { toast } from 'sonner';
import { describe, FieldShell } from '@/admin/ui/FieldShell';
import { isEmail } from '@/admin/validate';
import { Button } from '@/components/ui/Button';
import { whatsappLink, withCountry } from '@/data/links';
import type { RegistrationResult } from '@/data/requests';
import { saveRegistration } from '@/server/saveRegistration';
import { Honeypot } from './Honeypot';
import { sendEmail } from './submitRequest';

const EMPTY_FORM = { name: '', phone: '', email: '', message: '', website: '' };
type FormData = typeof EMPTY_FORM;
type Errors = Partial<Record<keyof FormData, string>>;

const FIELDS = [
  { name: 'name', label: 'Nom complet', type: 'text', autoComplete: 'name', placeholder: 'Ex : Amadou Diallo', required: true },
  { name: 'phone', label: 'Téléphone (WhatsApp si possible)', type: 'tel', autoComplete: 'tel', placeholder: 'Ex : 614 00 00 00', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'Ex : amadou@gmail.com', required: false },
] as const;

const validate = ({ name, phone, email }: FormData): Errors => {
  const errors: Errors = {};
  const digits = withCountry(phone);
  if (!name.trim()) errors.name = 'Indiquez votre nom.';
  if (digits.length < 8 || digits.length > 15) errors.phone = 'Indiquez un numéro de téléphone complet.';
  if (email.trim() && !isEmail(email.trim())) errors.email = 'Adresse email incorrecte, par exemple nom@exemple.com.';
  return errors;
};

interface RegistrationFormProps {
  slug: string;
  title: string;
  whatsapp: string;
  /** Inscriptions arrêtées par l'équipe, ou plus de place. */
  closed: 'closed' | 'full' | null;
}

export const RegistrationForm = ({ slug, title, whatsapp, closed }: RegistrationFormProps) => {
  const [data, setData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'editing' | 'sending' | 'done'>('editing');
  const [group, setGroup] = useState<string>();
  const sending = useRef(false);

  const change = ({ target: { name, value } }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((prev) => ({ ...prev, [name]: value }));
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
    const { status, whatsappGroup } = await saveRegistration({ formation: slug, ...data })
      .catch((): RegistrationResult => ({ status: 'failed' }));
    if (status === 'closed') {
      toast.error('Il n\'y a plus de place, ou les inscriptions viennent de fermer.');
    } else {
      // L'email prévient l'équipe ; il sert aussi de secours si l'enregistrement a échoué.
      const email = sendEmail({ ...data, details: { Formation: title, Message: data.message } }, `Inscription : ${title}`).catch(() => false);
      if (status === 'saved' || await email) {
        setGroup(whatsappGroup);
        setState('done');
        return;
      }
      toast.error('Votre inscription n\'est pas partie. Vérifiez votre connexion internet, puis réessayez.');
    }
    sending.current = false;
    setState('editing');
  };

  if (state === 'done') {
    return (
      <div role="status" className="text-center py-6">
        <CircleCheck size={48} className="text-orange mx-auto mb-4" />
        <h2 className="text-2xl text-petrol mb-3">Votre inscription est reçue</h2>
        <p className="mb-6">Merci {data.name.trim()}. Notre équipe vous contactera pour confirmer votre place.</p>
        {group && (
          <div className="mb-4 p-5 rounded-xl bg-orange/15">
            <p className="mb-4 text-petrol font-medium">Dernière étape : rejoignez le groupe WhatsApp de la formation pour recevoir les informations.</p>
            <a
              href={group}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 min-h-12 px-5 py-2 rounded-xl bg-orange text-petrol font-poppins font-semibold hover:bg-orange-light"
            >
              <Users size={20} className="shrink-0" /> Rejoindre le groupe WhatsApp
            </a>
          </div>
        )}
        <a
          href={whatsappLink(whatsapp, `Bonjour, je viens de m'inscrire à la formation : ${title}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl border-2 border-orange text-petrol font-poppins font-semibold hover:bg-orange"
        >
          <MessageCircle size={20} /> Nous écrire sur WhatsApp
        </a>
      </div>
    );
  }

  // Vérifié après `done` : la personne qui prend la dernière place voit bien sa confirmation.
  if (closed) {
    return (
      <div className="text-center py-6">
        <h2 className="text-2xl text-petrol mb-3">{closed === 'full' ? 'Formation complète' : 'Inscriptions fermées'}</h2>
        <p className="mb-6">
          {closed === 'full' ? 'Toutes les places sont prises pour le moment.' : 'Cette formation n\'accepte plus d\'inscriptions pour le moment.'}
        </p>
        <Button to="/formations">Voir les autres formations</Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative space-y-5">
      <h2 className="text-2xl text-petrol">Je m'inscris</h2>
      <Honeypot value={data.website} onChange={change} />
      {FIELDS.map(({ name, label, required, ...input }) => (
        <FieldShell key={name} name={name} label={label} required={required} error={errors[name]}>
          <input
            id={name}
            name={name}
            {...input}
            value={data[name]}
            onChange={change}
            aria-required={required}
            aria-invalid={Boolean(errors[name])}
            aria-describedby={describe(name, undefined, errors[name])}
            className="field"
          />
        </FieldShell>
      ))}
      <FieldShell name="message" label="Une question ?">
        <textarea id="message" name="message" rows={3} value={data.message} onChange={change} className="field resize-y" />
      </FieldShell>
      <Button type="submit" size="lg" disabled={state === 'sending'} className="w-full">
        {state === 'sending' ? 'Envoi en cours...' : 'Envoyer mon inscription'} <Send size={16} />
      </Button>
    </form>
  );
};
