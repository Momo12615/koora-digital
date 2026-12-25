import type { Metadata } from 'next';
import { PageBanner } from '@/components/ui/PageBanner';
import { CTASection } from '@/components/sections/CTASection';
import { getEntries } from '@/server/content';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';

export const metadata: Metadata = {
  title: 'Réalisations',
  description: 'Les projets de Koora Digital : identités visuelles, sites web, applications mobiles, campagnes et vidéos.',
};

export default async function Realisations() {
  const projects = await getEntries('realisations');

  return (
    <div className="pt-16">
      <PageBanner label="Réalisations" title="Notre Portfolio d'Excellence" />
      <PortfolioGrid projects={projects} />
      <CTASection />
    </div>
  );
}
