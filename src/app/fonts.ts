import { Inter, Poppins } from 'next/font/google';

const poppins = Poppins({ subsets: ['latin'], weight: ['600', '700'], variable: '--next-poppins' });
const inter = Inter({ subsets: ['latin'], variable: '--next-inter' });

export const fontClasses = `${poppins.variable} ${inter.variable}`;
