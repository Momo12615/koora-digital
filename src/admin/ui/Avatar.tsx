import { initials } from '@/data/people';

const SIZES = { md: 'size-14 text-lg', lg: 'size-16 sm:size-20 text-2xl' };

/** Initiales d'une personne qui gère le site. */
export const Avatar = ({ name, size = 'md' }: { name: string; size?: keyof typeof SIZES }) => (
  <span aria-hidden="true" className={`shrink-0 flex items-center justify-center rounded-full bg-petrol font-poppins font-bold text-orange ${SIZES[size]}`}>
    {initials(name)}
  </span>
);
