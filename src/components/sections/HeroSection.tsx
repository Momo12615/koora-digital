import { ArrowRight } from 'lucide-react';
import { Block } from '@/animations/Block';
import { Scene } from '@/three/Scene';
import type { SiteSettings } from '@/data/types';
import { Button } from '@/components/ui/Button';

export const HeroSection = ({ settings }: { settings: SiteSettings }) => (
  <section className="relative overflow-clip bg-petrol bg-grid text-white flex items-center lg:min-h-svh pt-[350px] pb-16 lg:py-28">
    <Scene name="planet" />
    <div className="container-koora relative">
      <div className="lg:w-[54%]">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          <Block as="span" effect="words" delay={0.2} className="block">
            {settings.heroTitle} <span className="text-orange">{settings.heroHighlight}</span>
          </Block>
        </h1>
        <Block as="p" delay={0.5} className="text-white/80 md:text-lg mb-8 max-w-xl">
          {settings.heroText}
        </Block>
        <Block delay={0.65} className="flex flex-col sm:flex-row gap-4">
          <Button to="/devis" size="lg">
            Démarrer un projet <ArrowRight size={16} />
          </Button>
          <Button to="/services" variant="secondaryOnDark" size="lg">Nos services</Button>
        </Block>
      </div>
    </div>
  </section>
);
