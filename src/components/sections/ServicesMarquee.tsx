'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/animations/gsap';
import { getIcon } from '@/data/icons';
import type { Entry } from '@/data/types';

/** Bandeau défilant : il accélère et change de sens avec le défilement. */
export const ServicesMarquee = ({ services }: { services: Entry<'services'>[] }) => {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!track.current || prefersReducedMotion()) return undefined;
    const loop = gsap.to(track.current, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    loop.totalTime(400); // laisse de la marge pour défiler en sens inverse
    const settle = gsap.quickTo(loop, 'timeScale', { duration: 0.8, ease: 'power2' });
    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      onUpdate: (self) => {
        const boost = Math.min(4, 1 + Math.abs(self.getVelocity()) / 500);
        settle(self.direction * boost);
        rest.restart(true);
      },
    });
    const rest = gsap.delayedCall(0.2, () => settle(trigger.direction || 1));
    return () => {
      trigger.kill();
      rest.kill();
      gsap.killTweensOf(loop);
      loop.kill();
    };
  }, []);

  return (
    <div className="bg-orange text-petrol overflow-clip py-4" aria-hidden="true">
      <div ref={track} className="flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {services.map(({ id, icon, title }) => {
              const Icon = getIcon(icon);
              return (
                <span key={id} className="font-poppins font-semibold flex items-center gap-3 px-6 whitespace-nowrap">
                  <Icon size={24} /> {title}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
