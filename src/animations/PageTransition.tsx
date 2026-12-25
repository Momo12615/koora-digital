'use client';

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';

const COLUMNS = 6;

/** Lien interne vers une autre page, ouvert par un clic simple. */
const internalTarget = (event: MouseEvent): string | null => {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return null;
  const url = new URL(link.href);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return null;
  return url.pathname + url.search + url.hash;
};

/**
 * Sortie de la page courante derrière des colonnes, puis entrée de la suivante.
 * Le clic est retenu le temps de la sortie, puis confié au routeur de Next.js.
 */
export const PageTransition = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const covering = useRef(false);

  // Sortie
  useEffect(() => {
    let destination = '';
    const onClick = (event: MouseEvent) => {
      const href = internalTarget(event);
      if (!href || !overlay.current || prefersReducedMotion()) return;
      event.preventDefault();
      destination = href;
      router.prefetch(href);
      if (covering.current) return;
      covering.current = true;
      gsap.fromTo(overlay.current.children, { scaleY: 0, transformOrigin: 'bottom' }, {
        scaleY: 1,
        duration: 0.35,
        stagger: 0.04,
        ease: 'power3.inOut',
        overwrite: true,
        onComplete: () => router.push(destination),
      });
    };
    // En phase de capture, pour passer avant le gestionnaire de next/link.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  // Entrée
  useLayoutEffect(() => {
    if (!covering.current || !overlay.current) return;
    covering.current = false;
    gsap.to(overlay.current.children, {
      scaleY: 0,
      transformOrigin: 'top',
      duration: 0.45,
      delay: 0.1,
      stagger: 0.04,
      ease: 'power3.inOut',
      overwrite: true,
    });
  }, [pathname]);

  // Les positions sont recalculées quand la hauteur change (filtres, étapes, images).
  useEffect(() => {
    if (!content.current) return undefined;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    observer.observe(content.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={content}>{children}</div>
      <div ref={overlay} aria-hidden="true" className="fixed inset-0 z-40 flex pointer-events-none">
        {Array.from({ length: COLUMNS }, (_, i) => (
          <span key={i} className="flex-1 -mr-px bg-petrol-light" style={{ transform: 'scaleY(0)' }} />
        ))}
      </div>
    </>
  );
};
