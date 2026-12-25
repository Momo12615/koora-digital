import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarDays, Check, Clock, GraduationCap, MapPin, Users, Wallet } from 'lucide-react';
import { Block } from '@/animations/Block';
import { AGENCY_ID } from '@/components/seo/AgencyData';
import { JsonLd } from '@/components/seo/JsonLd';
import { RegistrationForm } from '@/components/forms/RegistrationForm';
import { FormationCover } from '@/components/ui/FormationCover';
import { Card } from '@/components/ui/Card';
import { formatDay, isPast, seatsLabel } from '@/data/formations';
import { registrationPath } from '@/data/links';
import { pageMetadata, SITE_URL } from '@/data/seo';
import { findFormation, getSettings } from '@/server/content';

type Props = { params: Promise<{ slug: string }> };

// Chaque page est préparée à sa première visite, puis gardée jusqu'au prochain enregistrement.
export const generateStaticParams = () => [];
// Refaite chaque jour, pour retirer les dates passées.
export const revalidate = 86400;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const formation = await findFormation((await params).slug);
  if (!formation) return { title: 'Page introuvable' };
  return {
    ...pageMetadata({
      title: `Formation : ${formation.title}`,
      description: `${formation.duration}, ${formation.price}. ${formation.description}`,
      path: registrationPath(formation.slug),
    }),
    // Une formation cachée du catalogue reste réservée aux personnes qui ont le lien.
    robots: formation.published ? undefined : { index: false },
  };
}

export default async function RegistrationPage({ params }: Props) {
  const [formation, { whatsapp }] = await Promise.all([params.then(({ slug }) => findFormation(slug)), getSettings()]);
  if (!formation) notFound();
  const { slug, title, description, duration, price, level, topics, open, startDate, place, remaining } = formation;
  const facts = [
    { icon: Clock, label: 'Durée', value: duration },
    { icon: Wallet, label: 'Prix', value: price },
    { icon: GraduationCap, label: 'Niveau', value: level },
    { icon: CalendarDays, label: 'Début', value: startDate && !isPast(startDate) && formatDay(startDate) },
    { icon: MapPin, label: 'Lieu', value: place },
    { icon: Users, label: 'Places', value: remaining !== null && seatsLabel(remaining) },
  ].filter(({ value }) => value);

  return (
    // Page à partager, sans le menu ni le pied de page (voir globals.css).
    <div data-page-seule className="min-h-svh bg-petrol bg-grid text-white px-4 sm:px-6 py-8 lg:py-12">
      <JsonLd data={{ '@type': 'Course', name: title, description, url: SITE_URL + registrationPath(slug), inLanguage: 'fr', provider: { '@id': AGENCY_ID } }} />
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-block mb-8 lg:mb-12">
          <Image src="/koora_logo_horizontal.png" alt="Koora Digital, accueil" width={449} height={132} priority className="h-12 w-auto" />
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <Block effect="scale" className="mb-8">
              <FormationCover formation={formation} sizes="(min-width: 1024px) 488px, 100vw" className="h-48 sm:h-64 rounded-xl" />
            </Block>
            <Block as="p" className="font-poppins text-sm font-semibold text-orange mb-3">Formation</Block>
            <h1 className="text-3xl md:text-5xl font-bold mb-5">
              <Block as="span" effect="words" className="block">{title}</Block>
            </h1>
            <Block as="p" className="text-white/90 mb-8">{description}</Block>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {facts.map(({ icon: Icon, label, value }) => (
                <Block key={label} className="flex sm:flex-col gap-3">
                  <Icon size={24} className="text-orange shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-white/80">{label}</dt>
                    <dd className="font-poppins font-semibold">{value}</dd>
                  </div>
                </Block>
              ))}
            </dl>
            <Block>
              <h2 className="text-xl mb-3">Au programme</h2>
              <ul className="space-y-2">
                {topics.map((topic) => (
                  <li key={topic} className="flex items-center gap-3">
                    <Check size={20} className="text-orange shrink-0" /> {topic}
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <Card padding="p-6 sm:p-8" hoverEffect={false}>
            <RegistrationForm slug={slug} title={title} whatsapp={whatsapp} closed={!open ? 'closed' : remaining === 0 ? 'full' : null} />
          </Card>
        </div>
      </div>
    </div>
  );
}
