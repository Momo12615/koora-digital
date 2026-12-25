'use client';

import {
  useRef, useState,
  type ChangeEvent, type ComponentPropsWithoutRef, type FormEvent, type ReactNode,
} from 'react';
import { useSearchParams } from 'next/navigation';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Block } from '@/animations/Block';
import { BUDGETS, TIMELINES } from '@/data/requests';
import { Honeypot } from './Honeypot';
import { submitRequest } from './submitRequest';
import { toast } from 'sonner';
import { AlertCircle, ChevronRight, ChevronLeft, Send } from 'lucide-react';

interface DevisData {
  services: string[];
  name: string;
  company: string;
  email: string;
  phone: string;
  budget: string;
  timeline: string;
  description: string;
  website: string;
}

type DevisErrors = Partial<Record<keyof DevisData, string>>;

const EMPTY_FORM: DevisData = {
  services: [],
  name: '',
  company: '',
  email: '',
  phone: '',
  budget: '',
  timeline: '',
  description: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateStep = (step: number, data: DevisData): DevisErrors => {
  const errors: DevisErrors = {};
  if (step === 1 && data.services.length === 0) {
    errors.services = 'Sélectionnez au moins un service.';
  }
  if (step === 2) {
    if (!data.name.trim()) errors.name = 'Indiquez votre nom.';
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      errors.email = 'Indiquez une adresse email valide, par exemple nom@exemple.com.';
    }
    if (!data.phone.trim()) errors.phone = 'Indiquez votre numéro de téléphone.';
  }
  if (step === 3 && !data.description.trim()) {
    errors.description = 'Décrivez votre projet en quelques mots.';
  }
  return errors;
};

const ErrorMessage = ({ id, children }: { id: string; children: ReactNode }) => (
  <p id={id} role="alert" className="flex items-center gap-2 text-sm mt-2">
    <AlertCircle size={16} className="text-red shrink-0" /> {children}
  </p>
);

type FieldProps = {
  name: keyof DevisData;
  label: string;
  error?: string;
} & (
  | ({ as?: 'input' } & ComponentPropsWithoutRef<'input'>)
  | ({ as: 'select' } & ComponentPropsWithoutRef<'select'>)
  | ({ as: 'textarea' } & ComponentPropsWithoutRef<'textarea'>)
);

const Field = ({ name, label, error, as = 'input', className = '', children, ...props }: FieldProps) => {
  // L'union ci-dessus vérifie les attributs à l'appel ; ici un seul type suffit.
  const Tag = as as 'input';
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="text-sm font-medium text-petrol mb-2">{label}</label>
      <Tag
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`field ${className}`}
        {...(props as ComponentPropsWithoutRef<'input'>)}
      >
        {children}
      </Tag>
      {error && <ErrorMessage id={`${name}-error`}>{error}</ErrorMessage>}
    </div>
  );
};

const labelOf = (options: { value: string; label: string }[], value: string) => (
  options.find((option) => option.value === value)?.label ?? ''
);

export const DevisForm = ({ services }: { services: { slug: string; title: string }[] }) => {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<DevisErrors>({});
  const [sending, setSending] = useState(false);
  // Verrou immédiat : l'état `sending` n'est à jour qu'au rendu suivant.
  const sendingRef = useRef(false);
  const [formData, setFormData] = useState<DevisData>(() => {
    const requested = searchParams.get('service');
    const known = services.find((service) => service.slug === requested);
    return { ...EMPTY_FORM, services: known ? [known.slug] : [] };
  });

  const updateField = <K extends keyof DevisData>(name: K, value: DevisData[K]) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => updateField(e.target.name as Exclude<keyof DevisData, 'services'>, e.target.value);

  const handleServiceChange = (serviceId: string) => {
    const selected = formData.services.includes(serviceId)
      ? formData.services.filter((id) => id !== serviceId)
      : [...formData.services, serviceId];
    updateField('services', selected);
  };

  const prevStep = () => {
    setErrors({});
    setStep((s) => s - 1);
  };

  const sendRequest = async () => {
    sendingRef.current = true;
    setSending(true);
    const sent = await submitRequest({
      kind: 'devis',
      name: formData.name,
      email: formData.email.trim(),
      phone: formData.phone,
      website: formData.website,
      details: {
        Entreprise: formData.company,
        Services: services.filter(({ slug }) => formData.services.includes(slug)).map(({ title }) => title).join(', '),
        Budget: labelOf(BUDGETS, formData.budget),
        Délai: labelOf(TIMELINES, formData.timeline),
        Description: formData.description,
      },
    }, 'Demande de devis express - Koora Digital');
    sendingRef.current = false;
    setSending(false);

    if (sent) {
      toast.success('Demande de service envoyée avec succès ! Notre équipe étudiera votre demande.');
      setFormData(EMPTY_FORM);
      setStep(1);
    } else {
      toast.error('Votre demande n\'est pas partie. Vérifiez votre connexion internet, puis réessayez.');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return;

    const stepErrors = validateStep(step, formData);
    setErrors(stepErrors);
    const [firstInvalid] = Object.keys(stepErrors);
    if (firstInvalid) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (step < 3) {
      setStep(step + 1);
    } else {
      sendRequest();
    }
  };

  return (
    <section className="section-padding-sm max-w-3xl mx-auto px-6">
      {/* Progression */}
      <Block className="flex items-center justify-between mb-8" aria-hidden="true">
        {[1, 2, 3].map((num) => (
          <div key={num} className="flex items-center flex-1 last:flex-none">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-poppins font-semibold text-sm text-petrol ${
              step >= num ? 'bg-orange' : 'bg-gray-medium'
            }`}>
              {num}
            </div>
            {num < 3 && <div className={`h-1 flex-1 mx-4 ${step > num ? 'bg-orange' : 'bg-gray-medium'}`} />}
          </div>
        ))}
      </Block>

      <Card padding="p-6 md:p-8" hoverEffect={false}>
        <form onSubmit={handleSubmit} noValidate>
          <Honeypot value={formData.website} onChange={handleInputChange} />
          {/* Étape 1 : Services */}
          {step === 1 && (
            <div key={step} className="space-y-6 animate-step">
              <SectionTitle title="Sélectionnez les Services" subtitle="Étape 1 sur 3" />
              <fieldset aria-describedby={errors.services ? 'services-error' : undefined}>
                <legend className="sr-only">Services souhaités</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service) => {
                    const isChecked = formData.services.includes(service.slug);
                    return (
                      <label
                        key={service.slug}
                        className={`p-4 rounded-xl border cursor-pointer transition-koora flex items-center justify-between gap-3 font-medium text-petrol ${
                          isChecked ? 'border-orange bg-orange/10' : 'border-gray-medium hover:border-orange'
                        }`}
                      >
                        {service.title}
                        <input
                          type="checkbox"
                          name="services"
                          value={service.slug}
                          checked={isChecked}
                          onChange={() => handleServiceChange(service.slug)}
                          className="w-4 h-4 shrink-0 accent-petrol"
                        />
                      </label>
                    );
                  })}
                </div>
                {errors.services && <ErrorMessage id="services-error">{errors.services}</ErrorMessage>}
              </fieldset>
              <div className="flex justify-end pt-4">
                <Button type="submit">Suivant <ChevronRight size={16} /></Button>
              </div>
            </div>
          )}

          {/* Étape 2 : Coordonnées */}
          {step === 2 && (
            <div key={step} className="space-y-6 animate-step">
              <SectionTitle title="Vos Coordonnées" subtitle="Étape 2 sur 3" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Field name="name" label="Nom complet *" type="text" required autoComplete="name"
                  value={formData.name} onChange={handleInputChange} error={errors.name}
                  placeholder="Ex: Amadou Diallo" />
                <Field name="company" label="Nom de l'entreprise" type="text" autoComplete="organization"
                  value={formData.company} onChange={handleInputChange}
                  placeholder="Ex: Koora Agency" />
                <Field name="email" label="Adresse Email *" type="email" required autoComplete="email"
                  value={formData.email} onChange={handleInputChange} error={errors.email}
                  placeholder="Ex: diallo@koora.digital" />
                <Field name="phone" label="Téléphone *" type="tel" required autoComplete="tel"
                  value={formData.phone} onChange={handleInputChange} error={errors.phone}
                  placeholder="Ex: +224 614 92 30 15" />
              </div>
              <div className="flex justify-between pt-4">
                <Button variant="secondary" onClick={prevStep}><ChevronLeft size={16} /> Retour</Button>
                <Button type="submit">Suivant <ChevronRight size={16} /></Button>
              </div>
            </div>
          )}

          {/* Étape 3 : Détails projet */}
          {step === 3 && (
            <div key={step} className="space-y-6 animate-step">
              <SectionTitle title="Détails du Projet" subtitle="Étape 3 sur 3" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Field as="select" name="budget" label="Budget estimé"
                  value={formData.budget} onChange={handleInputChange}>
                  <option value="">Sélectionnez un budget</option>
                  {BUDGETS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </Field>
                <Field as="select" name="timeline" label="Délai souhaité"
                  value={formData.timeline} onChange={handleInputChange}>
                  <option value="">Sélectionnez un délai</option>
                  {TIMELINES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </Field>
              </div>
              <Field as="textarea" name="description" label="Description du Projet *" required rows={4}
                value={formData.description} onChange={handleInputChange} error={errors.description}
                className="resize-y" placeholder="Décrivez vos besoins de manière détaillée..." />
              <div className="flex flex-wrap justify-between gap-4 pt-4">
                <Button variant="secondary" onClick={prevStep} disabled={sending}>
                  <ChevronLeft size={16} /> Retour
                </Button>
                <Button type="submit" disabled={sending}>
                  {sending ? 'Envoi en cours...' : 'Envoyer ma demande'} <Send size={16} />
                </Button>
              </div>
            </div>
          )}
        </form>
      </Card>
    </section>
  );
};
