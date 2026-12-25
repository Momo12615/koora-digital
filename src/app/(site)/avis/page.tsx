import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Block } from '@/animations/Block';
import { ReviewForm } from '@/components/forms/ReviewForm';
import { Card } from '@/components/ui/Card';

const title = 'Donnez votre avis';
const description = 'Vous avez travaillé avec Koora Digital ? Partagez votre expérience en une minute.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'fr_FR' },
};

export default function ReviewPage() {
  return (
    // Page à partager, sans le menu ni le pied de page (voir globals.css).
    <div data-page-seule className="min-h-svh bg-petrol bg-grid text-white px-4 sm:px-6 py-8 lg:py-12">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-block mb-8 lg:mb-12">
          <Image src="/koora_logo_horizontal.png" alt="Koora Digital, accueil" width={449} height={132} priority className="h-12 w-auto" />
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="lg:sticky lg:top-12">
            <h1 className="text-3xl md:text-5xl font-bold mb-5">
              <Block as="span" effect="words" className="block">{title}</Block>
            </h1>
            <Block as="p" className="text-white/90 mb-4">{description}</Block>
            <Block as="p" className="text-white/90">Votre avis nous aide à progresser, et il aide d&apos;autres clients à nous choisir. Nous le lisons avant de le publier.</Block>
          </div>
          <Card padding="p-6 sm:p-8" hoverEffect={false}>
            <ReviewForm />
          </Card>
        </div>
      </div>
    </div>
  );
}
