import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/seo';

/** Moteurs de recherche et IA nommés : leur accès est voulu, il ne dépend pas de la règle générale. */
const WELCOME = [
  'Googlebot', 'Google-Extended', 'Bingbot', 'Applebot', 'Applebot-Extended',
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'PerplexityBot', 'Perplexity-User',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ['*', WELCOME].map((userAgent) => ({ userAgent, allow: '/', disallow: '/admin' })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
