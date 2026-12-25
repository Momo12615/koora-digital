import type { MouseEventHandler, ReactNode } from 'react';
import Link from 'next/link';

const BASE = 'inline-flex items-center justify-center gap-2 font-poppins font-semibold rounded-xl transition-[color,background-color,box-shadow,scale] duration-200 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';

const SIZES = {
  sm: 'min-h-8 px-4 py-1 text-sm',
  md: 'min-h-10 px-5 py-2 text-base',
  lg: 'min-h-12 px-6 py-2 text-base',
};

const VARIANTS = {
  // Texte bleu pétrole : le blanc sur orange n'atteint pas le contraste minimal.
  primary: 'bg-orange text-petrol hover:bg-orange-light hover:shadow-md',
  secondary: 'border-2 border-orange text-petrol hover:bg-orange',
  // Variante du bouton secondaire pour les fonds bleu pétrole.
  secondaryOnDark: 'border-2 border-orange text-orange hover:bg-orange hover:text-petrol',
};

interface ButtonProps {
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  to?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}

/** Affiche un lien si `to` est fourni, sinon un bouton. */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}: ButtonProps) => {
  const classes = `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

  if (to) {
    return <Link href={to} onClick={onClick} className={classes}>{children}</Link>;
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
};
