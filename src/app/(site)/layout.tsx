import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/animations/PageTransition';
import { fontClasses } from '../fonts';
import '../globals.css';
import '../../animations.css';

const description = 'Koora Digital — Agence de communication digitale africaine. Branding, développement web & mobile, marketing digital, community management, production audiovisuelle et formations.';

export const metadata: Metadata = {
  title: {
    default: 'Koora Digital — Agence de Communication Digitale',
    template: '%s | Koora Digital',
  },
  description,
  keywords: ['agence digitale', 'branding', 'développement web', 'marketing digital', 'Afrique', 'formation digitale'],
  authors: [{ name: 'Koora Digital' }],
  openGraph: {
    title: 'Koora Digital — Agence de Communication Digitale',
    description: 'Votre partenaire stratégique pour la transformation numérique en Afrique.',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={fontClasses}>
      <body>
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
