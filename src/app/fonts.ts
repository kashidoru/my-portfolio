import { Playfair_Display, DM_Sans, Barlow_Condensed, IBM_Plex_Sans, Atkinson_Hyperlegible } from 'next/font/google';

export const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-barlow',
  display: 'swap',
});

export const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex',
  display: 'swap',
});

export const atkinsonHyperlegible = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson',
  display: 'swap',
});

// New fonts for portfolio redesign
export const instrumentSerif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
});

export const geist = DM_Sans({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});
