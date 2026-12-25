import { pageMetadata } from '@/data/seo';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { telLink, whatsappLink } from '@/data/links';
import { getSocials } from '@/data/socials';
import { getSettings } from '@/server/content';
import { ContactForm } from '@/components/forms/ContactForm';
import { Block } from '@/animations/Block';

export const metadata = pageMetadata({
  title: 'Contacter l’agence à Conakry',
  description: 'Contactez Koora Digital à Conakry, Guinée, par téléphone, WhatsApp, email ou formulaire.',
  path: '/contact',
});

export default async function Contact() {
  const settings = await getSettings();
  const contactInfo = [
    { id: 1, icon: Phone, title: 'Téléphone', desc: settings.phone, action: telLink(settings.phone) },
    { id: 2, icon: MessageCircle, title: 'WhatsApp', desc: settings.whatsapp, action: whatsappLink(settings.whatsapp) },
    { id: 3, icon: Mail, title: 'Email professionnel', desc: settings.email, action: `mailto:${settings.email}` },
    { id: 4, icon: MapPin, title: 'Notre Bureau', desc: settings.address, action: null },
  ];

  return (
    <div className="pt-16">
      <PageBanner label="Contact" title="Contactez Notre Équipe" />

      <section className="section-padding">
        <div className="container-koora grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <SectionTitle
                title="Discutons de Votre Prochain Projet"
                subtitle="Coordonnées"
              />
              <Block as="p" effect="left" className="mb-8">
                Une idée ? Un besoin d'accompagnement ? Remplissez le formulaire de contact ou joignez-nous directement via nos canaux officiels.
              </Block>

              <div className="space-y-6 mb-8">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <Block key={info.id} effect="left" className="flex gap-4">
                      <div className="p-3 rounded-xl bg-orange/15 text-petrol shrink-0 self-start">
                        <Icon size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-base text-petrol mb-1">
                          {info.title}
                        </h3>
                        {info.action ? (
                          <a href={info.action} className="hover:underline decoration-orange decoration-2 underline-offset-4">
                            {info.desc}
                          </a>
                        ) : (
                          <span>
                            {info.desc}
                          </span>
                        )}
                      </div>
                    </Block>
                  );
                })}
              </div>
            </div>

            {/* Social Connect panel */}
            <Block effect="left" className="border-t border-gray-medium pt-6">
              <h3 className="font-semibold text-base text-petrol mb-4">Suivez-nous sur les réseaux</h3>
              <div className="flex items-center gap-3">
                {getSocials(settings).map(({ label, icon: Icon, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-light text-petrol hover:bg-orange transition-koora">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </Block>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <Card padding="p-6 md:p-8" hoverEffect={false} effect="right">
              <ContactForm />
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
