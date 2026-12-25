import { createElement } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { Block } from '@/animations/Block';
import { AGENCY_ID } from '@/components/seo/AgencyData';
import { JsonLd } from '@/components/seo/JsonLd';
import { CTASection } from '@/components/sections/CTASection';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageBanner } from '@/components/ui/PageBanner';
import { PortfolioCard } from '@/components/ui/PortfolioCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getIcon } from '@/data/icons';
import { servicePath } from '@/data/links';
import { pageMetadata, SITE_URL } from '@/data/seo';
import { getEntries } from '@/server/content';

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getEntries('services')).map(({ slug }) => ({ slug }));

const findService = async (params: Props['params']) => {
  const { slug } = await params;
  return (await getEntries('services')).find((service) => service.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await findService(params);
  if (!service) return { title: 'Page introuvable' };
  return pageMetadata({
    title: `${service.title} à Conakry, Guinée`,
    description: `${service.shortDesc} Demandez un devis à Koora Digital, agence à Conakry.`,
    path: servicePath(service.slug),
  });
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  if (!service) notFound();
  const { slug, title, icon, price, shortDesc, fullDesc, livrables, url } = service;
  const [services, projects] = await Promise.all([getEntries('services'), getEntries('realisations')]);
  const related = projects.filter((project) => project.service === slug).slice(0, 2);
  const others = services.filter((other) => other.slug !== slug);
  const address = SITE_URL + servicePath(slug);

  return (
    <div className="pt-16">
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'Service',
              name: title,
              description: fullDesc,
              url: address,
              provider: { '@id': AGENCY_ID },
              areaServed: { '@type': 'Country', name: 'Guinée' },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Services', item: `${SITE_URL}/services` },
                { '@type': 'ListItem', position: 2, name: title, item: address },
              ],
            },
          ],
        }}
      />
      <PageBanner label="Nos Services" title={title} />

      <section className="section-padding">
        <div className="container-koora grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <Block className="p-3 mb-6 w-fit rounded-xl bg-orange/15 text-petrol">{createElement(getIcon(icon), { size: 24 })}</Block>
            <Block as="p" className="font-poppins font-semibold text-xl md:text-2xl text-petrol mb-6">{shortDesc}</Block>
            <Block as="p" className="md:text-lg whitespace-pre-line">{fullDesc}</Block>
            {url && (
              <Block className="mt-6">
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 font-poppins font-semibold text-petrol hover:underline decoration-orange decoration-2 underline-offset-4">
                  Visiter le site de ce service <ExternalLink size={16} />
                </a>
              </Block>
            )}
          </div>
          <Card padding="p-6 md:p-8" hoverEffect={false} className="lg:col-span-5">
            {livrables.length > 0 && (
              <>
                <h2 className="text-xl font-bold text-petrol mb-4">Ce qui est inclus</h2>
                <ul className="space-y-3 mb-6">
                  {livrables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-orange shrink-0 mt-0.5" /> <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mb-6">Tarif : <span className="font-poppins font-semibold text-petrol">{price}</span></p>
            <Button to={`/devis?service=${slug}`} size="lg" className="w-full">Demander un devis <ArrowRight size={16} /></Button>
          </Card>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding border-t border-gray-medium">
          <div className="container-koora">
            <SectionTitle title="Nos réalisations pour ce service" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
              {related.map((item) => <PortfolioCard key={item.id} item={item} />)}
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section-padding bg-gray-light">
          <div className="container-koora">
            <SectionTitle title="Nos autres services" className="mb-8" />
            <Block>
              <ul className="flex flex-wrap gap-3">
                {others.map((other) => (
                  <li key={other.id}>
                    <Link href={servicePath(other.slug)} className="inline-flex items-center min-h-11 px-5 rounded-full bg-white shadow-sm font-poppins font-semibold text-petrol transition-colors duration-200 hover:bg-orange">
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Block>
          </div>
        </section>
      )}

      <CTASection ctaLink={`/devis?service=${slug}`} />
    </div>
  );
}
