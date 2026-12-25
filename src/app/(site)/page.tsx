import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, PenLine } from 'lucide-react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesMarquee } from '@/components/sections/ServicesMarquee';
import { StatsSection } from '@/components/sections/StatsSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FormationCover } from '@/components/ui/FormationCover';
import { PortfolioCard } from '@/components/ui/PortfolioCard';
import { Stars } from '@/components/ui/Stars';
import { Block } from '@/animations/Block';
import { registrationPath, servicePath } from '@/data/links';
import { describeAuthor, REVIEW_PATH } from '@/data/reviews';
import { getIcon } from '@/data/icons';
import { getEntries, getFormations, getSettings } from '@/server/content';

// Titre et description : ceux du site, dans layout.tsx.
export const metadata: Metadata = { alternates: { canonical: '/' } };

const TextLink = ({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) => (
  <Link
    href={to}
    className={`inline-flex items-center gap-2 font-poppins text-sm font-semibold text-petrol hover:underline decoration-orange decoration-2 underline-offset-4 ${className}`}
  >
    {children} <ArrowRight size={16} className="text-orange" />
  </Link>
);

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  to: string;
  linkText: string;
}

const SectionHeader = ({ title, subtitle, to, linkText }: SectionHeaderProps) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
    <SectionTitle title={title} subtitle={subtitle} className="" />
    <Block effect="right" className="shrink-0"><TextLink to={to}>{linkText}</TextLink></Block>
  </div>
);

export default async function Home() {
  const [settings, services, projects, formations, testimonials] = await Promise.all([
    getSettings(), getEntries('services'), getEntries('realisations'), getFormations(), getEntries('temoignages'),
  ]);
  const [leadProject, ...otherProjects] = projects.slice(0, 3);
  const featuredFormations = formations.filter(f => f.popular).slice(0, 3);

  return (
    <div>
      <HeroSection settings={settings} />
      <ServicesMarquee services={services} />
      <StatsSection settings={settings} />

      {/* ───── Services ───── */}
      <section className="section-padding">
        <div className="container-koora grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionTitle
                title="Nos Services Digitaux"
                subtitle="Ce que nous faisons de mieux"
                trigger="section"
                className="mb-8"
              />
              <Block trigger="section" delay={0.35}>
                <Button to="/services" variant="secondary">
                  Voir tous les services <ArrowRight size={16} />
                </Button>
              </Block>
            </div>
          </div>
          <ul className="lg:col-span-8 border-t border-gray-medium">
            {services.map(({ id, slug, icon, title, shortDesc }) => {
              const Icon = getIcon(icon);
              return (
              <Block as="li" key={id} effect="right" className="border-b border-gray-medium">
                <Link
                  href={servicePath(slug)}
                  className="service-row group flex items-center gap-4 md:gap-6 py-6 text-petrol"
                >
                  <span className="p-3 rounded-xl bg-orange/15 group-hover:bg-white transition-colors duration-300">
                    <Icon size={24} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-poppins font-bold text-xl md:text-2xl">{title}</span>
                    <span className="block mt-1 text-gray-dark group-hover:text-petrol transition-colors duration-300">
                      {shortDesc}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={24}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </Block>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───── Portfolio ───── */}
      {leadProject && (
      <section className="section-padding border-t border-gray-medium">
        <div className="container-koora">
          <SectionHeader
            title="Nos Réalisations Récentes"
            subtitle="Portfolio"
            to="/realisations"
            linkText="Voir le portfolio complet"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            <div className="md:col-span-2">
              <PortfolioCard item={leadProject} featured />
            </div>
            {otherProjects.map((item) => <PortfolioCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>
      )}

      {/* ───── Formations ───── */}
      {featuredFormations.length > 0 && (
      <section className="section-padding bg-gray-light">
        <div className="container-koora">
          <SectionHeader
            title="Nos Formations Digitales"
            subtitle="Montez en compétences"
            to="/formations"
            linkText="Voir le catalogue complet"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredFormations.map((f) => (
              <Card key={f.id} className="group flex flex-col">
                <FormationCover formation={f} sizes="(min-width: 768px) 33vw, 100vw" className="h-48 shrink-0 mb-5 rounded-xl" />
                <span className="text-sm text-gray mb-2">{f.category}, {f.level.toLowerCase()}</span>
                <h3 className="text-2xl font-bold text-petrol mb-3">{f.title}</h3>
                <p className="mb-6 flex-grow">{f.description}</p>
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-gray-medium">
                  <div>
                    <div className="text-sm text-gray">Durée : {f.duration}</div>
                    <div className="font-poppins font-bold text-petrol">{f.price}</div>
                  </div>
                  <Button to={f.open && f.remaining !== 0 ? registrationPath(f.slug) : '/formations'} size="sm">{f.open && f.remaining !== 0 ? "S'inscrire" : 'Voir'}</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ───── Testimonials ───── */}
      {testimonials.length > 0 && (
      <section className="section-padding">
        <div className="container-koora">
          <SectionTitle title="Ce Que Disent Nos Clients" subtitle="Témoignages" centered />
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto ${[1, 2, 4].includes(testimonials.length) ? 'max-w-4xl' : 'lg:grid-cols-3'}`}>
            {testimonials.map((t, index) => (
              <Card key={t.id} effect={index % 2 ? 'right' : 'left'} padding="p-8" className="flex flex-col">
                <div className="mb-4"><Stars count={Number(t.stars)} /></div>
                <p className="mb-6 flex-grow whitespace-pre-line break-words">« {t.quote} »</p>
                <div className="pt-4 border-t border-gray-medium">
                  <div className="font-poppins font-semibold text-petrol">{t.name}</div>
                  <div className="text-sm text-gray">{describeAuthor(t)}</div>
                </div>
              </Card>
            ))}
          </div>
          <Block className="mt-10 text-center">
            <Button to={REVIEW_PATH} variant="secondary"><PenLine size={16} /> Donner mon avis</Button>
          </Block>
        </div>
      </section>
      )}

      <CTASection />
    </div>
  );
}
