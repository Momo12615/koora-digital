'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle, Eye, Heading, ListChecks, Rocket, Target, type LucideIcon } from 'lucide-react';
import type { Presentation } from '@/data/types';
import { savePresentation } from '../actions';
import { PRESENTATION_GROUPS } from '../schema';
import { Badge } from './ContentCard';
import { ListField } from './ListField';
import { PANEL, Preview, SPLIT, TextField, TILE } from './Panels';
import { PanelTitle } from './PanelTitle';
import { order } from './rise';
import { SaveBar } from './SaveBar';
import { useLiveForm } from './useLiveForm';

const [ABOUT, GOALS, TITLES] = PRESENTATION_GROUPS;
const [bannerTitle, introTitle, introText, strengths] = ABOUT.fields;
const [vision, mission, plan] = GOALS.fields;
const [valuesTitle, teamTitle] = TITLES.fields;

const toText = (page: Presentation) => (
  { ...page, strengths: page.strengths.join('\n'), plan: page.plan.join('\n') } satisfies Record<keyof Presentation, string>
);
const toLines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean);

const TileHead = ({ icon: Icon, visible }: { icon: LucideIcon; visible: boolean }) => (
  <div className="flex items-center justify-between gap-2 mb-4">
    <span className="p-2 rounded-xl bg-orange/15 text-petrol"><Icon size={20} aria-hidden="true" /></span>
    {visible ? <Badge className="bg-green/15 text-black">Visible</Badge> : <Badge className="bg-gray-medium text-black">Caché du site</Badge>}
  </div>
);

/** Textes de la page Présentation. Les aperçus suivent la saisie ; rien ne change sur le site avant l'enregistrement. */
export const PresentationForm = ({ page }: { page: Presentation }) => {
  const { form, live, refresh, errors, saving, submit, note } = useLiveForm(savePresentation, toText(page));

  return (
    <form ref={form} onSubmit={submit} onInput={refresh} noValidate>
      <section id="qui-sommes-nous" style={order(5)} className={PANEL}>
        <div className={SPLIT}>
          <div className="min-w-0 p-5 sm:p-8 space-y-5">
            <PanelTitle icon={BookOpen} title={ABOUT.title} help="Le début de la page Présentation." />
            <TextField field={bannerTitle} value={page.bannerTitle} error={errors.bannerTitle} />
            <TextField field={introTitle} value={page.introTitle} error={errors.introTitle} />
            <TextField field={introText} value={page.introText} error={errors.introText} />
            <ListField field={strengths} value={page.strengths} error={errors.strengths} one="un point fort" onChange={refresh} />
          </div>
          <Preview>
            <p className="font-poppins text-sm font-semibold text-orange">À propos</p>
            <p className="font-poppins font-bold text-2xl leading-snug break-words">{live.bannerTitle || 'Titre à remplir'}</p>
            <div className="my-6 border-t border-white/15" />
            <p className="mb-3 font-poppins font-bold text-lg break-words">{live.introTitle || 'Titre à remplir'}</p>
            <div className="space-y-3 text-sm text-white/80">
              {live.introText.split(/\n\s*\n/).map((paragraph, index) => <p key={index} className="break-words whitespace-pre-line">{paragraph}</p>)}
            </div>
            <ul className="mt-5 space-y-2">
              {toLines(live.strengths).map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-sm font-medium">
                  <CheckCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-orange" /> <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </Preview>
        </div>
      </section>

      <section id="objectifs" style={order(6)} className={`${PANEL} p-5 sm:p-8`}>
        <PanelTitle icon={Target} title={GOALS.title} help={GOALS.help} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className={`${TILE} p-4 sm:p-5`}>
            <TileHead icon={Eye} visible={Boolean(live.vision.trim())} />
            <TextField field={vision} value={page.vision} error={errors.vision} />
          </div>
          <div className={`${TILE} p-4 sm:p-5`}>
            <TileHead icon={Rocket} visible={Boolean(live.mission.trim())} />
            <TextField field={mission} value={page.mission} error={errors.mission} />
          </div>
          <div className={`${TILE} p-4 sm:p-5 md:col-span-2`}>
            <TileHead icon={ListChecks} visible={toLines(live.plan).length > 0} />
            <ListField field={plan} value={page.plan} error={errors.plan} one="une action" onChange={refresh} />
          </div>
        </div>
      </section>

      <section id="titres" style={order(7)} className={`${PANEL} p-5 sm:p-8`}>
        <PanelTitle icon={Heading} title={TITLES.title} help="Les titres au-dessus de vos valeurs et de votre équipe." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {[
            { field: valuesTitle, label: 'Nos fondations', to: '/admin/valeurs', link: 'Gérer les valeurs' },
            { field: teamTitle, label: 'Notre équipe', to: '/admin/equipe', link: 'Gérer l’équipe' },
          ].map(({ field, label, to, link }) => (
            <div key={field.name} className={`${TILE} flex flex-col overflow-hidden`}>
              <div className="flex-1 min-h-32 flex flex-col items-center justify-center p-4 bg-petrol bg-grid text-white text-center">
                <span className="font-poppins text-sm font-semibold text-orange">{label}</span>
                <span className="mt-1 max-w-full font-poppins font-bold text-xl break-words">{live[field.name] || 'Titre à remplir'}</span>
              </div>
              <div className="p-4 sm:p-5">
                <TextField field={field} value={String(page[field.name])} error={errors[field.name]} />
                <Link href={to} className="mt-2 inline-flex items-center gap-2 min-h-11 font-medium text-petrol hover:underline">{link} <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SaveBar saving={saving} uploading={false} note={note} />
    </form>
  );
};
