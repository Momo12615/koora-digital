import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { fontClasses } from '../fonts';
import '../globals.css';

export const metadata: Metadata = {
  title: { default: 'Espace de gestion', template: '%s | Gestion Koora Digital' },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={fontClasses}>
      <body>
        <Toaster position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
