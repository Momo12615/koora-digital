'use client';

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  ChartNoAxesColumn, ExternalLink, Facebook, House, Linkedin, Mail, MapPin, MessageCircle, Music2, Phone, Share2, Youtube,
  type LucideIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { isProfile, telLink, whatsappLink } from '@/data/links';
import type { SiteSettings } from '@/data/types';
import { saveSettings } from '../actions';
import { SETTINGS_GROUPS } from '../schema';
import { completeUrl } from '../validate';
import { Badge } from './ContentCard';
import { describe, FieldShell } from './FieldShell';
import { PanelTitle } from './PanelTitle';
import { order } from './rise';
import { SaveBar } from './SaveBar';
import { useSave } from './useSave';

const [CONTACT, SOCIALS, HERO, STATS] = SETTINGS_GROUPS;

const ICONS: Partial<Record<keyof SiteSettings, LucideIcon>> = {
  phone: Phone, whatsapp: MessageCircle, email: Mail, address: MapPin,
  facebook: Facebook, linkedin: Linkedin, tiktok: Music2, youtube: Youtube,
};
const INPUT_TYPES: Partial<Record<string, string>> = { phone: 'tel', email: 'email', url: 'url' };
const PANEL = 'rise scroll-mt-4 shadow-sm bg-white rounded-xl mb-6 overflow-hidden';
const SPLIT = 'grid lg:grid-cols-2 xl:grid-cols-[1fr_400px]';

const readValues = (form: HTMLFormElement) => Object.fromEntries(new FormData(form)) as SiteSettings;

/** Fond bleu pétrole à droite d'un bloc : ce que verront les visiteurs. */
const Preview = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col p-5 sm:p-8 bg-petrol bg-grid text-white">
    <h3 className="mb-5 text-lg">Aperçu sur le site</h3>
    {children}
  </div>
);

const SocialStatus = ({ url }: { url: string }) => {
  if (!url) return <Badge className="bg-gray-medium text-black">Caché du site</Badge>;
  return isProfile(url)
    ? <Badge className="bg-green/15 text-black">Visible</Badge>
    : <Badge className="bg-orange/15 text-petrol">Adresse à compléter</Badge>;
};

/** Page « Infos du site ». Les aperçus suivent la saisie ; rien ne change sur le site avant l'enregistrement. */
export const InfosForm = ({ settings }: { settings: SiteSettings }) => {
  const [live, setLive] = useState(settings);
  const [saved, setSaved] = useState(settings);
  const sent = useRef(settings);
  const { errors, saving, onSubmit } = useSave(saveSettings, () => {
    setSaved(sent.current);
    toast.success('C’est enregistré. Le site est à jour.');
  });
  const changed = (Object.keys(live) as (keyof SiteSettings)[]).some((name) => live[name] !== saved[name]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    if (!saving) sent.current = readValues(event.currentTarget);
    onSubmit(event);
  };

  const input = ({ name, label, help, required, placeholder, kind }: (typeof SETTINGS_GROUPS)[number]['fields'][number]) => {
    const Icon = ICONS[name];
    const shared = {
      id: name, name, placeholder, defaultValue: settings[name],
      'aria-invalid': Boolean(errors[name]), 'aria-describedby': describe(name, help, errors[name]),
    };
    return (
      <FieldShell key={name} {...{ name, label, help, required }} error={errors[name]}>
        {kind === 'textarea'
          ? <textarea {...shared} rows={4} className="field resize-y field-sizing-content min-h-28" />
          : (
            <div className="relative">
              {Icon && <Icon size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-petrol pointer-events-none" />}
              <input {...shared} type={INPUT_TYPES[kind] ?? 'text'} className={`field ${Icon ? 'pl-12!' : ''}`} />
            </div>
          )}
      </FieldShell>
    );
  };

  const contacts = [
    { name: 'phone', text: live.phone, href: telLink(live.phone), action: 'Appeler' },
    { name: 'whatsapp', text: live.whatsapp, href: whatsappLink(live.whatsapp), action: 'Ouvrir WhatsApp' },
    { name: 'email', text: live.email, href: `mailto:${live.email}`, action: 'Écrire un email' },
    { name: 'address', text: live.address },
  ] as const;

  return (
    <form onSubmit={submit} onInput={(event) => setLive(readValues(event.currentTarget))} noValidate>
      <section id="coordonnees" style={order(5)} className={PANEL}>
        <div className={SPLIT}>
          <div className="p-5 sm:p-8 space-y-5">
            <PanelTitle icon={Phone} title={CONTACT.title} help={CONTACT.help} />
            {CONTACT.fields.map(input)}
          </div>
          <Preview>
            <ul className="space-y-5">
              {contacts.map((contact) => {
                const Icon = ICONS[contact.name]!;
                return (
                  <li key={contact.name} className="flex items-start gap-3">
                    <span className="p-2 rounded-xl bg-white/10 text-orange"><Icon size={20} aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <p className="break-words">{contact.text || 'À remplir'}</p>
                      {'href' in contact && contact.text && (
                        <a href={contact.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 min-h-8 text-sm font-medium text-orange hover:underline">
                          {contact.action} <ExternalLink size={16} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-auto pt-5 text-sm text-white/90">Cliquez sur les liens pour vérifier que vos coordonnées sont bonnes.</p>
          </Preview>
        </div>
      </section>

      <section id="reseaux" style={order(6)} className={`${PANEL} p-5 sm:p-8`}>
        <PanelTitle icon={Share2} title={SOCIALS.title} help={SOCIALS.help} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {SOCIALS.fields.map((field) => {
            const url = completeUrl(live[field.name].trim());
            return (
              <div key={field.name} className="p-4 sm:p-5 rounded-xl border-2 border-gray-medium transition-colors duration-200 focus-within:border-orange">
                {input(field)}
                <div className="flex flex-wrap items-center justify-between gap-2 mt-3 min-h-8">
                  <SocialStatus url={url} />
                  {isProfile(url) && (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 min-h-8 text-sm font-medium text-petrol hover:underline">
                      Ouvrir la page <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="accueil" style={order(7)} className={PANEL}>
        <div className={SPLIT}>
          <div className="p-5 sm:p-8 space-y-5">
            <PanelTitle icon={House} title={HERO.title} help="La première chose que voient les visiteurs." />
            {HERO.fields.map(input)}
          </div>
          <Preview>
            <p className="mb-4 font-poppins font-bold text-2xl leading-snug break-words">
              {live.heroTitle} <span className="text-orange">{live.heroHighlight}</span>
            </p>
            <p className="text-white/80 break-words whitespace-pre-line">{live.heroText}</p>
          </Preview>
        </div>
      </section>

      <section id="chiffres" style={order(8)} className={`${PANEL} p-5 sm:p-8`}>
        <PanelTitle icon={ChartNoAxesColumn} title={STATS.title} help={STATS.help} />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
          {([1, 2, 3, 4] as const).map((n) => {
            const value = live[`stat${n}Value`].trim();
            return (
              <div key={n} className="flex flex-col rounded-xl border-2 border-gray-medium overflow-hidden transition-colors duration-200 focus-within:border-orange">
                <div className="flex-1 min-h-32 flex flex-col items-center justify-center p-4 bg-gray-light text-center">
                  {value
                    ? <><span className="max-w-full font-poppins font-bold text-4xl text-petrol break-words">{value}</span><span className="mt-1 max-w-full text-sm text-gray-dark break-words">{live[`stat${n}Label`]}</span></>
                    : <Badge className="bg-gray-medium text-black">Caché du site</Badge>}
                </div>
                <div className="p-4 space-y-4">{STATS.fields.slice(n * 2 - 2, n * 2).map(input)}</div>
              </div>
            );
          })}
        </div>
      </section>

      <SaveBar saving={saving} uploading={false} note={changed ? 'Vous avez des changements à enregistrer.' : undefined} />
    </form>
  );
};
