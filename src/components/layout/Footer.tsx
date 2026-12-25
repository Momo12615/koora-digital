import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Block } from '@/animations/Block';
import { Mail, MapPin, Phone } from 'lucide-react';
import { servicePath, telLink } from '@/data/links';
import { getSocials } from '@/data/socials';
import { getEntries, getSettings } from '@/server/content';

const PAGES = [
  ['Accueil', '/'],
  ['Présentation', '/a-propos'],
  ['Nos Services', '/services'],
  ['Nos Formations', '/formations'],
  ['Réalisations', '/realisations'],
];

const LINK = 'text-sm text-white/80 hover:text-orange transition-colors duration-200';

const ColumnTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="font-semibold text-base mb-5 relative pb-2">
    {children}
    <span className="absolute bottom-0 left-0 h-0.5 w-8 rounded-full bg-orange" />
  </h2>
);

export const Footer = async () => {
  const [settings, services] = await Promise.all([getSettings(), getEntries('services')]);
  const contacts = [
    { icon: MapPin, text: settings.address },
    { icon: Phone, text: settings.phone, href: telLink(settings.phone) },
    { icon: Mail, text: settings.email, href: `mailto:${settings.email}` },
  ];

  return (
  <footer className="bg-petrol text-white overflow-clip">
    <div className="container-koora pt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <Block>
          <Link href="/" className="inline-block mb-4">
            <Image
              src="/koora_logo_horizontal.png"
              alt="Koora Digital, accueil"
              width={449}
              height={132}
              className="h-12 w-auto"
            />
          </Link>
          <p className="text-sm text-white/80 mb-5">
            Transformons vos idées en expériences digitales.
          </p>
          <div className="flex items-center gap-2">
            {getSocials(settings).map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-orange hover:text-petrol transition-koora"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </Block>

        <Block>
          <ColumnTitle>Navigation</ColumnTitle>
          <ul className="space-y-3">
            {PAGES.map(([label, href]) => (
              <li key={href}><Link href={href} className={LINK}>{label}</Link></li>
            ))}
          </ul>
        </Block>

        <Block>
          <ColumnTitle>Services clés</ColumnTitle>
          <ul className="space-y-3">
            {services.slice(0, 5).map(({ id, slug, title }) => (
              <li key={id}><Link href={servicePath(slug)} className={LINK}>{title}</Link></li>
            ))}
          </ul>
        </Block>

        <Block>
          <ColumnTitle>Contactez-nous</ColumnTitle>
          <ul className="space-y-3">
            {contacts.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon size={16} className="text-orange shrink-0" aria-hidden="true" />
                {href
                  ? <a href={href} className={LINK}>{text}</a>
                  : <span className="text-sm text-white/80">{text}</span>}
              </li>
            ))}
            <li className="pt-2">
              <Link href="/devis" className="font-poppins text-sm font-semibold text-orange hover:underline">
                Demander un devis
              </Link>
            </li>
          </ul>
        </Block>
      </div>

      <Block className="text-center text-sm text-white/80 py-6 border-t border-white/10">
        &copy; {new Date().getFullYear()} Koora Digital. Tous droits réservés. Réalisé avec excellence en Guinée.
      </Block>
    </div>
  </footer>
  );
};
