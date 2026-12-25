import { pageMetadata } from '@/data/seo';
import { CheckCircle } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { MemberCard } from '@/components/ui/MemberCard';
import { CTASection } from '@/components/sections/CTASection';
import { Block } from '@/animations/Block';
import { getIcon } from '@/data/icons';
import { getEntries, getPresentation } from '@/server/content';

export const metadata = pageMetadata({
  title: 'Présentation de l’agence à Conakry',
  description: 'Vision, mission, valeurs et équipe de Koora Digital, agence de communication digitale à Conakry, Guinée.',
  path: '/a-propos',
});

export default async function About() {
  const [page, values, [director, ...members]] = await Promise.all([getPresentation(), getEntries('valeurs'), getEntries('equipe')]);
  const goals = [{ title: 'Notre Vision', text: page.vision }, { title: 'Notre Mission', text: page.mission }].filter(({ text }) => text);

  return (
    <div className="pt-16">
      <PageBanner label="À propos" title={page.bannerTitle} />

      <section className="section-padding">
        <div className="container-koora grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle title={page.introTitle} subtitle="Qui sommes-nous ?" />
            {page.introText.split(/\n\s*\n/).map((paragraph, index) => (
              <Block as="p" effect="left" key={index} className="mb-6 whitespace-pre-line">{paragraph}</Block>
            ))}
            <ul className="space-y-3">
              {page.strengths.map((item) => (
                <Block as="li" effect="left" key={item} className="flex items-center gap-3 font-poppins text-sm font-semibold text-petrol">
                  <CheckCircle size={16} className="text-orange shrink-0" />
                  {item}
                </Block>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {goals.map(({ title, text }) => (
              <Card key={title} effect="right">
                <h3 className="text-2xl font-bold text-petrol mb-2">{title}</h3>
                <p className="whitespace-pre-line">{text}</p>
              </Card>
            ))}
            {page.plan.length > 0 && (
              <Card effect="right">
                <h3 className="text-2xl font-bold text-petrol mb-2">Notre Plan d'Action</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {page.plan.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Card>
            )}
          </div>
        </div>
      </section>

      {values.length > 0 && (
      <section className="section-padding bg-gray-light">
        <div className="container-koora">
          <SectionTitle title={page.valuesTitle} subtitle="Nos fondations" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map(({ id, icon, title, desc }) => {
              const Icon = getIcon(icon);
              return (
                <Card key={id} padding="p-8" className="text-center">
                  <div className="p-3 rounded-full bg-orange/15 text-petrol inline-flex mb-6">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-petrol mb-3">{title}</h3>
                  <p>{desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {director && (
      <section className="section-padding">
        <div className="container-koora">
          <SectionTitle title={page.teamTitle} subtitle="Notre équipe" centered />
          <div className="mb-8"><MemberCard member={director} featured /></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {members.map((member) => <MemberCard key={member.id} member={member} />)}
          </div>
        </div>
      </section>
      )}

      <CTASection />
    </div>
  );
}
