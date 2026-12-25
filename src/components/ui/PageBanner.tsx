import { Block } from '@/animations/Block';
import { Scene } from '@/three/Scene';

/** Bannière bleu pétrole commune aux pages intérieures. */
export const PageBanner = ({ label, title }: { label: string; title: string }) => (
  <section className="relative overflow-clip bg-petrol bg-grid text-white pt-20 pb-40 md:pt-28 md:pb-52 text-center">
    <Scene name="waves" className="fade-top" />
    <div className="container-koora relative">
      <Block as="span" className="font-poppins text-sm font-semibold text-orange block mb-3">{label}</Block>
      <h1 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto">
        <Block as="span" effect="words" className="block">{title}</Block>
      </h1>
    </div>
  </section>
);
