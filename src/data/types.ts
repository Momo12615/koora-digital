/** Contenus du site, modifiables dans le back-office (`src/admin/schema.ts`). */

export interface Service {
  title: string;
  shortDesc: string;
  fullDesc: string;
  livrables: string[];
  price: string;
  icon: string;
  /** Site vitrine du service ; vide s'il n'en a pas. */
  url: string;
}

export interface Formation {
  category: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  price: string;
  topics: string[];
  popular: boolean;
  /** Inscriptions en ligne ouvertes sur la page `/inscription/<slug>`. */
  open: boolean;
  /** Photo de couverture ; vide, une illustration la remplace. */
  image: string;
  /** Début de la prochaine session, « 2027-01-12 » ; vide si la date n'est pas fixée. */
  startDate: string;
  place: string;
  /** Nombre de places ; vide, sans limite. */
  seats: string;
  /** Invitation au groupe WhatsApp des inscrits. Donnée seulement après l'inscription, jamais dans les pages du site. */
  whatsappGroup?: string;
}

export type PortfolioTone = 'petrol' | 'orange' | 'blue' | 'yellow';

export interface PortfolioItem {
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  description: string;
  client: string;
  year: string;
  /** Couleur de fond du visuel. */
  tone: PortfolioTone;
  /** Emblème repris dans l'illustration. */
  icon: string;
  /** Service proposé pour un projet similaire (`slug` du service). */
  service: string;
  /** Photo du projet ; vide, une illustration la remplace. */
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
  facebook: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  stars: string;
}

/** Valeur de l'agence, sur la page Présentation. */
export interface CompanyValue {
  title: string;
  desc: string;
  icon: string;
}

export interface ContentTypes {
  realisations: PortfolioItem;
  formations: Formation;
  services: Service;
  equipe: TeamMember;
  temoignages: Testimonial;
  valeurs: CompanyValue;
}

export type ContentType = keyof ContentTypes;

/** Un contenu tel qu'il est affiché : ses champs, plus son identifiant et son nom d'adresse. */
export type Entry<T extends ContentType> = ContentTypes[T] & { id: number; slug: string };

/** Textes de la page Présentation. */
export interface Presentation {
  bannerTitle: string;
  introTitle: string;
  /** Une ligne vide sépare deux paragraphes. */
  introText: string;
  strengths: string[];
  vision: string;
  mission: string;
  plan: string[];
  valuesTitle: string;
  teamTitle: string;
}

export type SiteSettings = Record<
  | 'phone' | 'whatsapp' | 'email' | 'address'
  | 'facebook' | 'linkedin' | 'tiktok' | 'youtube'
  | 'heroTitle' | 'heroHighlight' | 'heroText'
  | `stat${1 | 2 | 3 | 4}${'Value' | 'Label'}`,
  string
>;
