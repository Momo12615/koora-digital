import { Facebook, Linkedin, MessageCircle, Music2, Youtube } from 'lucide-react';
import { whatsappLink } from './links';
import type { SiteSettings } from './types';

/** Réseaux sociaux renseignés dans le back-office ; un lien vide n'est pas affiché. */
export const getSocials = (settings: SiteSettings) => [
  { label: 'Facebook', icon: Facebook, href: settings.facebook },
  { label: 'LinkedIn', icon: Linkedin, href: settings.linkedin },
  { label: 'TikTok', icon: Music2, href: settings.tiktok },
  { label: 'YouTube', icon: Youtube, href: settings.youtube },
  { label: 'WhatsApp', icon: MessageCircle, href: whatsappLink(settings.whatsapp) },
].filter(({ href }) => href);
