export const BUDGETS = [
  { value: 'petit', label: 'Moins de 500 000 GNF' },
  { value: 'moyen', label: '500 000 GNF - 2 000 000 GNF' },
  { value: 'grand', label: 'Plus de 2 000 000 GNF' },
];

export const TIMELINES = [
  { value: 'urgent', label: 'Urgent (Moins de 2 semaines)' },
  { value: 'normal', label: 'Standard (1 à 2 mois)' },
  { value: 'flexible', label: 'Flexible' },
];

export interface NewRequest {
  kind: 'devis' | 'message';
  name: string;
  email: string;
  phone: string;
  /** Réponses affichées telles quelles dans le back-office : intitulé → texte. */
  details: Record<string, string>;
  /** Champ caché : seul un robot le remplit. */
  website: string;
}

export interface RegistrationResult {
  status: 'saved' | 'closed' | 'failed';
  /** Lien du groupe WhatsApp de la formation, donné aux seuls inscrits. */
  whatsappGroup?: string;
}

export interface NewRegistration {
  /** `slug` de la formation. */
  formation: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  /** Champ caché : seul un robot le remplit. */
  website: string;
}
