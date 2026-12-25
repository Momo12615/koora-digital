import { Block } from '@/animations/Block';
import type { SiteSettings } from '@/data/types';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

const NUMBER = 'font-poppins font-bold text-4xl md:text-6xl text-petrol';

/** « 50+ » devient le nombre 50, animé, suivi de « + ». Un texte sans nombre au début est affiché tel quel. */
const getStats = (settings: SiteSettings) => ([1, 2, 3, 4] as const)
  .map((n) => {
    const value = settings[`stat${n}Value`];
    const [, end, suffix] = value.match(/^(\d+)(.*)$/) ?? [];
    return { id: n, value, end, suffix, label: settings[`stat${n}Label`] };
  })
  .filter(({ value }) => value);

export const StatsSection = ({ settings }: { settings: SiteSettings }) => (
  <section className="py-16 border-b border-gray-medium">
    <div className="container-koora grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
      {getStats(settings).map((stat) => (
        <Block key={stat.id} effect="scale" className="flex flex-col items-center">
          {stat.end ? (
            <AnimatedCounter end={Number(stat.end)} suffix={stat.suffix} className={NUMBER} />
          ) : (
            <span className={NUMBER}>{stat.value}</span>
          )}
          <span className="mt-2 text-gray">{stat.label}</span>
        </Block>
      ))}
    </div>
  </section>
);
