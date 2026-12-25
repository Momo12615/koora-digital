import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

export const Badge = ({ children, className = 'bg-white text-petrol' }: { children: ReactNode; className?: string }) => (
  <span className={`px-3 py-1 rounded-full text-sm font-medium ${className}`}>{children}</span>
);

interface ContentCardProps {
  /** Page de modification. */
  href: string;
  icon: LucideIcon;
  image?: string;
  badges?: ReactNode;
  title: string;
  subtitle: string;
  children: ReactNode;
  /** Boutons du bas. */
  actions: ReactNode;
}

/** Grande carte d'une liste : bandeau avec le symbole ou la photo, détails, boutons. */
export const ContentCard = ({ href, icon: Icon, image, badges, title, subtitle, children, actions }: ContentCardProps) => (
  <article className="group h-full flex flex-col rounded-xl bg-white shadow-sm border-2 border-transparent overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-orange hover:shadow-md">
    <Link href={href} className={`relative flex flex-col justify-end overflow-hidden bg-petrol bg-grid text-white p-5 ${image ? 'min-h-52' : 'min-h-36'}`}>
      {image
        ? <><Image src={image} alt="" fill sizes="(min-width: 1280px) 540px, 100vw" className="object-cover transition-[scale] duration-500 group-hover:scale-105" /><span className="absolute inset-0 bg-linear-to-t from-petrol via-petrol/80 to-petrol/20" /></>
        : <Icon size={128} strokeWidth={1} aria-hidden="true" className="absolute -right-4 -bottom-6 text-white/15 transition-[rotate,scale] duration-500 group-hover:scale-110 group-hover:-rotate-6" />}
      {badges && <span className="relative flex flex-wrap gap-2 mb-3 empty:hidden">{badges}</span>}
      <span className="relative block font-poppins font-bold text-xl">{title}</span>
      <span className="relative block text-sm text-white/90">{subtitle}</span>
    </Link>
    <div className="flex-1 flex flex-col p-5">{children}</div>
    <div className="px-3 py-2 border-t border-gray-medium">{actions}</div>
  </article>
);
