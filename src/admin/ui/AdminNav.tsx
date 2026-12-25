'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen, Briefcase, ExternalLink, GraduationCap, House, Inbox, LogOut, Menu, MessageSquareHeart, MessageSquareQuote, Images,
  Settings, UserCog, Users, X, type LucideIcon,
} from 'lucide-react';
import { logout } from '../actions';

const LINKS: { title?: string; items: { href: string; label: string; icon: LucideIcon }[] }[] = [
  {
    items: [
      { href: '/admin', label: 'Accueil', icon: House },
      { href: '/admin/demandes', label: 'Demandes reçues', icon: Inbox },
      { href: '/admin/avis', label: 'Avis reçus', icon: MessageSquareHeart },
    ],
  },
  {
    title: 'Contenu du site',
    items: [
      { href: '/admin/presentation', label: 'Présentation', icon: BookOpen },
      { href: '/admin/realisations', label: 'Réalisations', icon: Images },
      { href: '/admin/formations', label: 'Formations', icon: GraduationCap },
      { href: '/admin/services', label: 'Services', icon: Briefcase },
      { href: '/admin/equipe', label: 'Équipe', icon: Users },
      { href: '/admin/temoignages', label: 'Témoignages', icon: MessageSquareQuote },
      { href: '/admin/infos', label: 'Infos du site', icon: Settings },
    ],
  },
];

const ITEM = 'w-full flex items-center gap-3 min-h-11 lg:min-h-9 px-3 rounded-xl text-left font-medium transition-colors duration-200 cursor-pointer';

export const AdminNav = ({ userName, badges }: { userName: string; badges: Record<string, number> }) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const isActive = (href: string) => {
    if (href === '/admin') return pathname === href;
    // Les valeurs se gèrent depuis la page Présentation.
    return pathname.startsWith(href) || (href === '/admin/presentation' && pathname.startsWith('/admin/valeurs'));
  };

  // Le fond orange glisse jusqu'à la page ouverte.
  useLayoutEffect(() => {
    const menu = nav.current;
    if (!menu) return undefined;
    const place = () => {
      const link = menu.querySelector<HTMLElement>('[aria-current="page"]');
      if (!pill.current) return;
      pill.current.style.opacity = link ? '1' : '0';
      if (!link) return;
      pill.current.style.translate = `0 ${link.offsetTop}px`;
      pill.current.style.height = `${link.offsetHeight}px`;
      menu.dataset.ready = '';
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(menu);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="bg-petrol text-white lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto no-scrollbar lg:flex lg:flex-col">
      <div className="flex items-center justify-between p-4 lg:px-6">
        <Link href="/admin" aria-label="Accueil de l’espace de gestion">
          <Image src="/koora_logo_horizontal.png" alt="" width={449} height={132} priority className="h-10 w-auto" />
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-gestion"
          className="lg:hidden flex items-center gap-2 min-h-11 px-3 rounded-xl font-poppins font-semibold cursor-pointer hover:bg-white/10"
        >
          {open ? <X size={24} /> : <Menu size={24} />} {open ? 'Fermer' : 'Menu'}
        </button>
      </div>

      <div
        id="menu-gestion"
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out lg:visible lg:flex lg:flex-col lg:flex-1 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] invisible'}`}
      >
        <div className="overflow-hidden px-3 lg:overflow-visible lg:flex lg:flex-col lg:flex-1 lg:pb-4">
          <nav ref={nav} aria-label="Menu de gestion" onClick={() => setOpen(false)} className="group/menu relative">
            <span ref={pill} aria-hidden="true" className="absolute inset-x-0 top-0 rounded-xl bg-orange opacity-0 transition-[translate,opacity] duration-300 ease-out" />
            {LINKS.map(({ title, items }) => (
              <div key={title ?? 'debut'} className="mb-4">
                {title && <p className="px-3 mb-1 text-sm text-white/70">{title}</p>}
                <ul className="space-y-1">
                  {items.map(({ href, label, icon: Icon }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={isActive(href) ? 'page' : undefined}
                        className={`relative ${ITEM} ${isActive(href) ? 'text-petrol font-semibold not-group-data-ready/menu:bg-orange' : 'hover:bg-white/10'}`}
                      >
                        <Icon size={20} className="shrink-0" />
                        <span className="flex-1">{label}</span>
                        {badges[href] > 0 && (
                          <span className={`min-w-6 px-2 rounded-full text-center text-sm font-semibold ${isActive(href) ? 'bg-petrol text-white' : 'bg-orange text-petrol'}`}>
                            {badges[href]}<span className="sr-only"> à voir</span>
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-auto pt-3 pb-4 lg:pb-0 border-t border-white/15 space-y-1">
            <a href="/" target="_blank" className={`${ITEM} hover:bg-white/10`}>
              <ExternalLink size={20} className="shrink-0" /> Voir le site
            </a>
            <Link
              href="/admin/compte"
              onClick={() => setOpen(false)}
              aria-current={isActive('/admin/compte') ? 'page' : undefined}
              className={`${ITEM} ${isActive('/admin/compte') ? 'bg-orange text-petrol' : 'hover:bg-white/10'}`}
            >
              <UserCog size={20} className="shrink-0" />
              <span className="min-w-0"><span className="block">Mon compte</span><span className="block text-sm opacity-80 truncate">{userName}</span></span>
            </Link>
            <form action={logout}>
              <button type="submit" className={`${ITEM} hover:bg-white/10`}>
                <LogOut size={20} className="shrink-0" /> Se déconnecter
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  );
};
