export interface NewReview {
  name: string;
  role: string;
  company: string;
  /** Téléphone ou email, jamais publié. */
  contact: string;
  quote: string;
  /** De 1 à 5. */
  stars: number;
  /** Champ caché : seul un robot le remplit. */
  website: string;
}

export const REVIEW_PATH = '/avis';
export const QUOTE_MAX = 1000;
export const QUOTE_MIN = 10;

/** « Fondatrice, Boutique Aïcha » : la fonction et l'entreprise sont facultatives. */
export const describeAuthor = ({ role, company }: { role: string; company: string }) => [role, company].filter(Boolean).join(', ');
