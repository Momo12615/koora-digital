import type { Metadata } from 'next';
import { Block } from '@/animations/Block';
import { Button } from '@/components/ui/Button';
import { Scene } from '@/three/Scene';

export const metadata: Metadata = { title: 'Page introuvable' };

export default function NotFound() {
  return (
    // `data-page-seule` cache le menu et le pied de page (voir globals.css).
    <section
      data-page-seule
      className="relative overflow-clip min-h-svh bg-petrol bg-grid text-white text-center flex flex-col items-center justify-center pt-8 pb-28"
    >
      <div className="absolute inset-x-0 bottom-0 h-1/2">
        <Scene name="waves" className="fade-top" />
      </div>

      {/* « 404 » : la planète Koora remplace le zéro dès que la scène 3D est prête. */}
      <div aria-hidden="true" className="group relative w-full [--taille:min(48svh,48vw,460px)] h-(--taille)">
        <div className="h-full flex items-center justify-center font-poppins font-bold leading-none text-[calc(var(--taille)*0.84)]">
          <Block as="span" effect="left">4</Block>
          <span className="w-[calc(var(--taille)*0.78)] text-orange transition-opacity duration-300 group-has-[canvas]:opacity-0">0</span>
          <Block as="span" effect="right">4</Block>
        </div>
        <Scene name="planetZero" />
      </div>

      <div className="container-koora relative">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          <Block as="span" effect="words" className="block">Cette page est introuvable</Block>
        </h1>
        <Block as="p" delay={0.2} className="mb-8">L'adresse saisie est incorrecte ou la page a été déplacée.</Block>
        <Block delay={0.3}><Button to="/" size="lg">Retour à l'accueil</Button></Block>
      </div>
    </section>
  );
}
