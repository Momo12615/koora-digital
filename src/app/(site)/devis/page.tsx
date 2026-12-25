import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageBanner } from '@/components/ui/PageBanner';
import { getEntries } from '@/server/content';
import { DevisForm } from '@/components/forms/DevisForm';

export const metadata: Metadata = {
  title: 'Demander un devis',
  description: 'Décrivez votre projet en trois étapes et recevez une proposition de Koora Digital.',
};

export default async function Devis() {
  const services = (await getEntries('services')).map(({ slug, title }) => ({ slug, title }));

  return (
    <div className="pt-16">
      <PageBanner label="Demande de service" title="Formulaire de Devis Express" />
      {/* useSearchParams impose une limite Suspense pour garder la page statique */}
      <Suspense fallback={<div className="min-h-[600px]" />}>
        <DevisForm services={services} />
      </Suspense>
    </div>
  );
}
