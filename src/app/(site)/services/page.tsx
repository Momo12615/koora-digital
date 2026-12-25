import { pageMetadata } from '@/data/seo';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CTASection } from '@/components/sections/CTASection';
import { getIcon } from '@/data/icons';
import { servicePath } from '@/data/links';
import { getEntries } from '@/server/content';

export const metadata = pageMetadata({
  title: 'Services de communication et marketing digital à Conakry',
  description: 'Branding, site web, application mobile, réseaux sociaux, publicité et vidéo : les services de Koora Digital, agence digitale à Conakry, Guinée.',
  path: '/services',
});

export default async function Services() {
  const services = await getEntries('services');

  return (
  <div className="pt-16">
    <PageBanner label="Nos Services" title="Des Solutions Créatives & Technologiques" />

    <section className="section-padding">
      <div className="container-koora grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map(({ id, slug, icon, title, price, fullDesc, livrables, url }) => {
          const Icon = getIcon(icon);
          return (
          <Card key={id} padding="p-6 md:p-8" className="flex flex-col h-full">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="p-3 rounded-xl bg-orange/15 text-petrol">
                <Icon size={24} />
              </div>
              <span className="font-poppins text-sm font-semibold text-petrol bg-gray-light px-3 py-1 rounded-full">
                {price}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-petrol mb-4">
              <Link href={servicePath(slug)} className="hover:underline decoration-orange decoration-2 underline-offset-4">{title}</Link>
            </h2>
            <p className="mb-6">{fullDesc}</p>

            <div className="border-t border-gray-medium pt-4 flex-grow">
              <h3 className="text-base font-semibold text-petrol mb-3">Livrables inclus</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {livrables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={16} className="text-orange shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
              {url && (
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-8 font-poppins text-sm font-semibold text-petrol hover:underline decoration-orange decoration-2 underline-offset-4">
                  Visiter le site <ExternalLink size={16} /><span className="sr-only"> de {title}</span>
                </a>
              )}
              <Link href={servicePath(slug)} className="inline-flex items-center min-h-8 font-poppins text-sm font-semibold text-petrol hover:underline decoration-orange decoration-2 underline-offset-4">
                En savoir plus<span className="sr-only"> sur {title}</span>
              </Link>
              <Button to={`/devis?service=${slug}`} size="sm">
                Demander ce service <ChevronRight size={16} />
              </Button>
            </div>
          </Card>
          );
        })}
      </div>
    </section>

    <CTASection />
  </div>
);
}
