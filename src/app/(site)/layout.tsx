import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AgencyData } from '@/components/seo/AgencyData';
import { pageMetadata, SITE_NAME, SITE_URL } from '@/data/seo';
import { PageTransition } from '@/animations/PageTransition';
import { fontClasses } from '../fonts';
import '../globals.css';
import '../../animations.css';

const home = pageMetadata({
  title: 'Koora Digital | Agence de marketing digital à Conakry, Guinée',
  description: 'Agence de communication et marketing digital à Conakry, en Guinée : branding, sites web, applications, réseaux sociaux, vidéo et formations.',
  path: '/',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: String(home.title), template: `%s | ${SITE_NAME}` },
  description: home.description,
  authors: [{ name: SITE_NAME }],
  openGraph: home.openGraph,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={fontClasses}>
      <body>
        <AgencyData />
        <div className="min-h-screen flex flex-col overflow-x-clip">
          <Toaster position="top-right" richColors />
          <Navbar />
          <main className="flex-grow">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
