import { PROJECT_TYPES } from '@/data/portfolio';
import type { ContentType, ContentTypes, Presentation, SiteSettings } from '@/data/types';

/** Description des formulaires du back-office. Ajouter un champ ici suffit à l'afficher et à le vérifier. */

interface BaseField {
  name: string;
  label: string;
  help?: string;
  required?: boolean;
  placeholder?: string;
}

export type Field = BaseField & (
  | { kind: 'text' | 'textarea' | 'lines' | 'phone' | 'email' | 'toggle' | 'image' | 'icon' | 'tone' | 'date' | 'number' }
  /** `host` : seul site accepté, par exemple « chat.whatsapp.com ». */
  | { kind: 'url'; host?: string }
  | { kind: 'choice'; options: { value: string; label: string }[] }
  | { kind: 'suggest'; options: string[] }
);

export interface FieldGroup {
  title: string;
  help?: string;
  fields: Field[];
}

export interface ContentSchema {
  /** Titre de la page : « Réalisations ». */
  label: string;
  intro: string;
  /** « une réalisation », pour les boutons et les messages. */
  one: string;
  add: string;
  /** Page du site où le contenu apparaît. */
  page: string;
  titleField: string;
  detailField: string;
  imageField?: string;
  /** Valeurs déjà remplies dans un nouveau formulaire. */
  defaults?: Record<string, string | boolean>;
  groups: FieldGroup[];
}

type Schema<T extends ContentType> = ContentSchema & {
  titleField: keyof ContentTypes[T];
  detailField: keyof ContentTypes[T];
  imageField?: keyof ContentTypes[T];
  groups: (FieldGroup & { fields: (Field & { name: keyof ContentTypes[T] })[] })[];
};

const choices = (values: string[]) => values.map((value) => ({ value, label: value }));

export const SCHEMAS: { [T in ContentType]: Schema<T> } = {
  realisations: {
    label: 'Réalisations',
    intro: 'Les projets montrés dans votre portfolio. Les trois premiers apparaissent aussi sur la page d’accueil.',
    one: 'cette réalisation',
    add: 'Ajouter une réalisation',
    page: '/realisations',
    titleField: 'title',
    detailField: 'client',
    imageField: 'image',
    groups: [
      {
        title: 'Le projet',
        fields: [
          { name: 'title', label: 'Titre', kind: 'text', required: true, placeholder: 'Ex : Site e-commerce' },
          { name: 'subtitle', label: 'Sous-titre', kind: 'text', placeholder: 'Ex : Boutique mode africaine' },
          { name: 'category', label: 'Type de projet', kind: 'choice', required: true, options: choices(PROJECT_TYPES) },
          { name: 'description', label: 'Description', kind: 'textarea', required: true, help: 'Deux ou trois phrases : ce que vous avez fait pour ce client.' },
          { name: 'client', label: 'Nom du client', kind: 'text', required: true },
          { name: 'year', label: 'Année', kind: 'text', required: true, placeholder: 'Ex : 2026' },
          { name: 'tags', label: 'Mots-clés', kind: 'lines', help: 'Un mot-clé par ligne.' },
          { name: 'service', label: 'Service proposé', kind: 'choice', options: [], help: 'Quand un visiteur clique sur ce projet, ce service est déjà coché dans la demande de devis.' },
        ],
      },
      {
        title: 'La photo',
        fields: [
          { name: 'image', label: 'Photo du projet', kind: 'image', help: 'Choisissez une photo horizontale. Sans photo, une illustration est affichée.' },
        ],
      },
      {
        title: 'L’illustration, s’il n’y a pas de photo',
        fields: [
          { name: 'tone', label: 'Couleur de fond', kind: 'tone', required: true },
          { name: 'icon', label: 'Symbole', kind: 'icon', required: true },
        ],
      },
    ],
  },
  formations: {
    label: 'Formations',
    intro: 'Le catalogue de vos formations, avec les prix et les programmes.',
    one: 'cette formation',
    add: 'Ajouter une formation',
    page: '/formations',
    titleField: 'title',
    detailField: 'price',
    imageField: 'image',
    defaults: { open: true },
    groups: [
      {
        title: 'La photo de couverture',
        fields: [
          { name: 'image', label: 'Photo de couverture', kind: 'image', help: 'Affichée sur le site et en haut de la page d’inscription. Choisissez une photo horizontale. En attendant, une illustration est affichée.' },
        ],
      },
      {
        title: 'La formation',
        fields: [
          { name: 'title', label: 'Titre', kind: 'text', required: true, placeholder: 'Ex : Créer son site web' },
          { name: 'category', label: 'Catégorie', kind: 'suggest', required: true, options: ['Marketing', 'Création', 'Développement', 'Branding'], placeholder: 'Choisir ou écrire' },
          { name: 'description', label: 'Description', kind: 'textarea', required: true },
          { name: 'price', label: 'Prix', kind: 'text', required: true, placeholder: 'Ex : 150 000 GNF' },
          { name: 'duration', label: 'Durée', kind: 'text', required: true, placeholder: 'Ex : 3 jours (21h)' },
          { name: 'level', label: 'Niveau', kind: 'choice', required: true, options: choices(['Débutant', 'Intermédiaire', 'Avancé', 'Tous niveaux']) },
          { name: 'topics', label: 'Programme', kind: 'lines', required: true, help: 'Un sujet par ligne.' },
          { name: 'popular', label: 'Afficher comme « Populaire »', kind: 'toggle', help: 'Les trois premières formations populaires apparaissent sur la page d’accueil.' },
        ],
      },
      {
        title: 'La prochaine session',
        help: 'Affichée sur le site et sur la page d’inscription. Laissez vide ce qui n’est pas encore décidé.',
        fields: [
          { name: 'startDate', label: 'Date de début', kind: 'date' },
          { name: 'place', label: 'Lieu', kind: 'text', placeholder: 'Ex : Kipé, Conakry ou En ligne' },
          { name: 'seats', label: 'Nombre de places', kind: 'number', placeholder: 'Ex : 20', help: 'Quand toutes les places sont prises, les inscriptions se ferment toutes seules. Vide : pas de limite.' },
          { name: 'open', label: 'Inscriptions ouvertes', kind: 'toggle', help: 'Désactivez pour arrêter les inscriptions : le lien affichera « Inscriptions fermées ».' },
        ],
      },
      {
        title: 'Le groupe WhatsApp',
        help: 'Après son inscription, la personne voit un bouton pour rejoindre ce groupe. Le lien n’est pas affiché ailleurs sur le site.',
        fields: [
          { name: 'whatsappGroup', label: 'Lien du groupe', kind: 'url', host: 'chat.whatsapp.com', placeholder: 'https://chat.whatsapp.com/…', help: 'Dans WhatsApp : ouvrez le groupe, puis « Inviter via un lien » et « Copier le lien ». Vide : pas de bouton.' },
        ],
      },
    ],
  },
  services: {
    label: 'Services',
    intro: 'Ce que vous proposez à vos clients. Ces services sont aussi ceux du formulaire de devis.',
    one: 'ce service',
    add: 'Ajouter un service',
    page: '/services',
    titleField: 'title',
    detailField: 'price',
    groups: [
      {
        title: 'Le service',
        fields: [
          { name: 'title', label: 'Nom du service', kind: 'text', required: true },
          { name: 'shortDesc', label: 'Résumé', kind: 'textarea', required: true, help: 'Une phrase, affichée sur la page d’accueil.' },
          { name: 'fullDesc', label: 'Description complète', kind: 'textarea', required: true, help: 'Affichée sur la page Services.' },
          { name: 'livrables', label: 'Ce qui est inclus', kind: 'lines', required: true, help: 'Un élément par ligne.' },
          { name: 'price', label: 'Prix', kind: 'text', required: true, placeholder: 'Ex : Sur devis' },
          { name: 'url', label: 'Site de ce service', kind: 'url', placeholder: 'https://…', help: 'Si ce service a son propre site vitrine, collez son adresse : un bouton « Visiter le site » apparaît sur la page Services.' },
          { name: 'icon', label: 'Symbole', kind: 'icon', required: true },
        ],
      },
    ],
  },
  equipe: {
    label: 'Équipe',
    intro: 'Les membres de votre équipe. La première personne de la liste est affichée en grand.',
    one: 'cette personne',
    add: 'Ajouter une personne',
    page: '/a-propos',
    titleField: 'name',
    detailField: 'role',
    imageField: 'image',
    groups: [
      {
        title: 'La personne',
        fields: [
          { name: 'name', label: 'Nom complet', kind: 'text', required: true },
          { name: 'role', label: 'Fonction', kind: 'text', required: true, placeholder: 'Ex : Directrice générale' },
          { name: 'bio', label: 'Présentation', kind: 'textarea', required: true },
          { name: 'image', label: 'Photo', kind: 'image', help: 'Une photo carrée, avec le visage au centre. Sans photo, les initiales sont affichées.' },
          { name: 'linkedin', label: 'Lien LinkedIn', kind: 'url', placeholder: 'https://linkedin.com/in/…' },
          { name: 'facebook', label: 'Lien Facebook', kind: 'url', placeholder: 'https://facebook.com/…' },
        ],
      },
    ],
  },
  temoignages: {
    label: 'Témoignages',
    intro: 'Les avis de vos clients, affichés sur la page d’accueil.',
    one: 'ce témoignage',
    add: 'Ajouter un témoignage',
    page: '/',
    titleField: 'name',
    detailField: 'company',
    groups: [
      {
        title: 'Le témoignage',
        fields: [
          { name: 'name', label: 'Nom du client', kind: 'text', required: true },
          { name: 'role', label: 'Fonction', kind: 'text', placeholder: 'Ex : Fondatrice' },
          { name: 'company', label: 'Entreprise', kind: 'text' },
          { name: 'quote', label: 'Son avis', kind: 'textarea', required: true, help: 'Sans guillemets : le site les ajoute.' },
          { name: 'stars', label: 'Note', kind: 'choice', required: true, options: ['5', '4', '3', '2', '1'].map((n) => ({ value: n, label: `${n} sur 5` })) },
        ],
      },
    ],
  },
  valeurs: {
    label: 'Nos valeurs',
    intro: 'Les valeurs de votre agence, affichées sur la page Présentation.',
    one: 'cette valeur',
    add: 'Ajouter une valeur',
    page: '/a-propos',
    titleField: 'title',
    detailField: 'desc',
    groups: [
      {
        title: 'La valeur',
        fields: [
          { name: 'title', label: 'Nom', kind: 'text', required: true, placeholder: 'Ex : Confiance' },
          { name: 'desc', label: 'Explication', kind: 'textarea', required: true, help: 'Une ou deux phrases.' },
          { name: 'icon', label: 'Symbole', kind: 'icon', required: true },
        ],
      },
    ],
  },
};

export const isContentType = (value: string): value is ContentType => Object.hasOwn(SCHEMAS, value);

const statFields = ([1, 2, 3, 4] as const).flatMap((n): (Field & { name: keyof SiteSettings })[] => [
  { name: `stat${n}Value`, label: `Chiffre ${n}`, kind: 'text', placeholder: 'Ex : 50+' },
  { name: `stat${n}Label`, label: `Texte sous le chiffre ${n}`, kind: 'text', placeholder: 'Ex : Projets livrés' },
]);

export const SETTINGS_GROUPS: (Omit<FieldGroup, 'fields'> & { fields: (Field & { name: keyof SiteSettings })[] })[] = [
  {
    title: 'Vos coordonnées',
    help: 'Affichées sur la page Contact et en bas de toutes les pages.',
    fields: [
      { name: 'phone', label: 'Numéro de téléphone', kind: 'phone', required: true, help: 'Avec l’indicatif du pays, par exemple +224.' },
      { name: 'whatsapp', label: 'Numéro WhatsApp', kind: 'phone', required: true, help: 'Proposé aussi aux personnes qui s’inscrivent à une formation.' },
      { name: 'email', label: 'Adresse email', kind: 'email', required: true },
      { name: 'address', label: 'Adresse du bureau', kind: 'text', required: true },
    ],
  },
  {
    title: 'Vos réseaux sociaux',
    help: 'Copiez ici l’adresse complète de votre page. Laissez vide pour cacher un réseau.',
    fields: [
      { name: 'facebook', label: 'Facebook', kind: 'url' },
      { name: 'linkedin', label: 'LinkedIn', kind: 'url' },
      { name: 'tiktok', label: 'TikTok', kind: 'url' },
      { name: 'youtube', label: 'YouTube', kind: 'url' },
    ],
  },
  {
    title: 'Le haut de la page d’accueil',
    fields: [
      { name: 'heroTitle', label: 'Grand titre', kind: 'text', required: true },
      { name: 'heroHighlight', label: 'Fin du titre, en orange', kind: 'text' },
      { name: 'heroText', label: 'Texte de présentation', kind: 'textarea', required: true },
    ],
  },
  {
    title: 'Vos chiffres clés',
    help: 'Laissez un chiffre vide pour le cacher.',
    fields: statFields,
  },
];

export const PRESENTATION_GROUPS: (Omit<FieldGroup, 'fields'> & { fields: (Field & { name: keyof Presentation })[] })[] = [
  {
    title: 'Qui sommes-nous ?',
    fields: [
      { name: 'bannerTitle', label: 'Titre de la page', kind: 'text', required: true },
      { name: 'introTitle', label: 'Titre de la présentation', kind: 'text', required: true },
      { name: 'introText', label: 'Votre histoire', kind: 'textarea', required: true, help: 'Laissez une ligne vide entre deux paragraphes.' },
      { name: 'strengths', label: 'Vos points forts', kind: 'lines' },
    ],
  },
  {
    title: 'Vision, mission et plan d’action',
    help: 'Laissez un texte vide pour le cacher.',
    fields: [
      { name: 'vision', label: 'Notre vision', kind: 'textarea' },
      { name: 'mission', label: 'Notre mission', kind: 'textarea' },
      { name: 'plan', label: 'Notre plan d’action', kind: 'lines' },
    ],
  },
  {
    title: 'Titres des autres parties',
    fields: [
      { name: 'valuesTitle', label: 'Au-dessus des valeurs', kind: 'text', required: true },
      { name: 'teamTitle', label: 'Au-dessus de l’équipe', kind: 'text', required: true },
    ],
  },
];
