'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { gsap } from '@/animations/gsap';
import { Button } from '@/components/ui/Button';
import { useAdminShortcut } from './useAdminShortcut';

const NAV_LINKS = [
  { name: 'Accueil', path: '/' },
  { name: 'Présentation', path: '/a-propos' },
  { name: 'Services', path: '/services' },
  { name: 'Formations', path: '/formations' },
  { name: 'Réalisations', path: '/realisations' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const adminShortcut = useAdminShortcut();
  const progress = useRef<HTMLDivElement>(null);

  // Progression de lecture
  useEffect(() => {
    const tween = gsap.fromTo(progress.current, { scaleX: 0 }, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <nav aria-label="Navigation principale" className="fixed top-0 left-0 w-full z-50 bg-petrol text-white shadow-md">
      <div className="container-koora h-16 flex items-center justify-between">
        <Link href="/" {...adminShortcut} draggable={false} className="shrink-0 select-none [-webkit-touch-callout:none]">
          <Image
            priority
            src="/koora_logo_horizontal.png"
            alt="Koora Digital, accueil"
            width={449}
            height={132}
            className="h-10 w-auto"
          />
        </Link>

        {/* Menu bureau */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              aria-current={pathname === link.path ? 'page' : undefined}
              className={`font-poppins text-sm font-semibold py-1 border-b-2 transition-koora ${
                  pathname === link.path ? 'text-orange border-orange' : 'border-transparent hover:text-orange'
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Button to="/devis" size="sm" className="hidden! lg:inline-flex!">
          Demander un devis
        </Button>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-xl lg:hidden cursor-pointer"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div ref={progress} aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-full bg-orange origin-left" />

      {/* Menu mobile */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-petrol border-t border-white/10 shadow-lg animate-fade-in">
          <div className="flex flex-col p-6 gap-4" onClick={() => setIsOpen(false)}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                aria-current={pathname === link.path ? 'page' : undefined}
                className={`font-poppins font-semibold py-2 border-b border-white/10 ${
                    pathname === link.path ? 'text-orange' : 'hover:text-orange'
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <Button to="/devis" className="mt-2 w-full">Demander un devis</Button>
          </div>
        </div>
      )}
    </nav>
  );
};
