import { pageMetadata } from '@/data/seo';
import { BookOpen, Award, BarChart2 } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { CTASection } from '@/components/sections/CTASection';
import { getFormations } from '@/server/content';
import { FormationsCatalog } from '@/components/sections/FormationsCatalog';

export const metadata = pageMetadata({
  title: 'Formations en marketing digital à Conakry',
  description: 'Formations pratiques en marketing digital, création de contenu, site web et branding à Conakry, Guinée, avec certificat et suivi.',
  path: '/formations',
});

const perks = [
  {
    id: 1,
    icon: BookOpen,
    title: 'Pratique & concret',
    desc: 'Nos formations sont axées sur des cas réels et des projets pratiques applicables immédiatement.',
  },
  {
    id: 2,
    icon: Award,
    title: 'Certificat de formation',
    desc: 'Repartez avec une certification attestant de vos nouvelles compétences digitales.',
  },
  {
    id: 3,
    icon: BarChart2,
    title: 'Suivi post-formation',
    desc: 'Bénéficiez d\'un accompagnement de suivi pour vous aider à appliquer vos acquis.',
  }
];

// Refaite chaque jour, pour retirer les dates passées.
export const revalidate = 86400;

export default async function Formations() {
  const formations = await getFormations();

  return (
    <div className="pt-16">
      <PageBanner label="Nos Formations" title="Montez en Compétences Digitales" />
      <FormationsCatalog formations={formations} />

      <section className="section-padding bg-gray-light">
        <div className="container-koora">
          <SectionTitle title="Pourquoi Se Former Chez Koora ?" subtitle="Nos avantages" centered />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {perks.map(({ id, icon: Icon, title, desc }) => (
              <Card key={id} padding="p-8" className="text-center">
                <div className="p-3 rounded-full bg-orange/15 text-petrol inline-flex mb-6">
                  <Icon size={24} />
                </div>
                <h3 className="text-2xl font-bold text-petrol mb-3">{title}</h3>
                <p>{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
