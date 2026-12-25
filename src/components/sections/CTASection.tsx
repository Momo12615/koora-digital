import { ArrowRight } from 'lucide-react';
import { Block } from '@/animations/Block';
import { Scene } from '@/three/Scene';
import { Button } from '@/components/ui/Button';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
}

export const CTASection = ({
  title = "Prêt à transformer votre présence en ligne ?",
  subtitle = "Contactez notre équipe d'experts dès aujourd'hui pour concevoir vos outils de demain.",
  ctaText = "Discuter d'un projet",
  ctaLink = "/devis",
}: CTASectionProps) => (
  <section className="relative overflow-clip bg-petrol bg-grid text-white pt-24 pb-56 border-b border-white/10">
    <Scene name="waves" className="fade-top" />
    <div className="container-koora relative text-center">
      <h2 className="text-3xl md:text-[40px] md:leading-[1.25] font-bold mb-6 max-w-3xl mx-auto">
        <Block as="span" effect="words" className="block">{title}</Block>
      </h2>
      <Block as="p" className="mb-10 max-w-xl mx-auto text-white/80">{subtitle}</Block>
      <Block effect="scale" className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button to={ctaLink} size="lg" className="w-full sm:w-auto">
          {ctaText} <ArrowRight size={16} />
        </Button>
        <Button to="/contact" variant="secondaryOnDark" size="lg" className="w-full sm:w-auto bg-petrol">
          Nous contacter
        </Button>
      </Block>
    </div>
  </section>
);
