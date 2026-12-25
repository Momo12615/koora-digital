/**
 * Koora Digital — Centralized Color Tokens
 * Palette officielle de la charte graphique Koora Digital.
 * Source unique de vérité pour toutes les couleurs de l'app.
 */

// ─── Palette Primaire ──────────────────────────────────────────────────────────
export const BRAND = {
    /** Orange — Boutons primaires, CTA, accents */
    orange: '#F59E0B',
    /** Variation orange claire pour hover */
    orangeLight: '#FACC15',
    /** Variation orange foncé pour active */
    orangeDark: '#D97706',

    /** Bleu pétrole — Fond dark, navigation, header */
    petrol: '#083D4A',
    /** Variation claire du bleu pétrole */
    petrolLight: '#0A4F5E',
    /** Variation encore plus claire */
    petrolLighter: '#0E6B80',
};

// ─── Couleurs Secondaires ──────────────────────────────────────────────────────
export const SECONDARY = {
    /** Bleu clair — Liens, icônes, états */
    blue: '#0EA5E9',
    /** Vert — Succès, indicateurs positifs */
    green: '#22C55E',
    /** Rouge — Erreurs, actions destructrices */
    red: '#EF4444',
    /** Jaune — Alertes, mises en garde */
    yellow: '#FACC15',
};

// ─── Neutres ──────────────────────────────────────────────────────────────────
export const NEUTRAL = {
    white: '#FFFFFF',
    black: '#111827',
    gray: '#6B7280',
    grayLight: '#F3F4F6',
    grayMedium: '#E5E7EB',
    grayDark: '#374151',
};

// ─── Dégradés officiels ───────────────────────────────────────────────────────
export const GRADIENTS = {
    /** Dégradé hero principal — bleu pétrole vers bleu clair */
    hero: 'linear-gradient(135deg, #083D4A 0%, #0A4F5E 50%, #0EA5E9 100%)',
    /** Dégradé CTA — orange vers jaune */
    cta: 'linear-gradient(to right, #F59E0B, #FACC15)',
    /** Dégradé accent — orange vers rouge */
    accent: 'linear-gradient(to right, #F59E0B, #EF4444)',
    /** Dégradé bleu — bleu pétrole vers bleu clair */
    blue: 'linear-gradient(to right, #0EA5E9, #00BCD4)',
    /** Overlay sombre pour images */
    overlay: 'linear-gradient(to bottom, rgba(8,61,74,0.1), rgba(8,61,74,0.8))',
};

// ─── Thème Dark ───────────────────────────────────────────────────────────────
export const DARK = {
    bg: '#071E27',              // fond global (légèrement plus sombre que le bleu pétrole)
    bgCard: '#0A2E3A',          // fond des cartes
    bgCardHover: '#0D3A48',     // fond cartes au hover
    surface: '#083D4A',         // surfaces principales
    border: 'rgba(245,158,11,0.15)', // bordures subtiles orange
    borderMuted: 'rgba(255,255,255,0.08)', // bordures neutres
    text: '#F8FAFC',            // texte principal
    textDim: '#94A3B8',         // texte secondaire
    accent: BRAND.orange,       // orange — CTA
    navBg: 'rgba(8,61,74,0.95)', // navbar avec blur
};

// ─── Thème Light ──────────────────────────────────────────────────────────────
export const LIGHT = {
    bg: '#F8FAFC',              // fond global
    bgCard: '#FFFFFF',          // fond des cartes
    bgCardHover: '#F1F5F9',     // fond cartes au hover
    surface: '#FFFFFF',         // surfaces principales
    border: 'rgba(8,61,74,0.1)', // bordures subtiles pétrole
    borderMuted: 'rgba(0,0,0,0.06)', // bordures neutres
    text: '#111827',            // texte principal
    textDim: '#6B7280',         // texte secondaire
    accent: BRAND.orange,       // orange — CTA
    navBg: 'rgba(255,255,255,0.95)', // navbar avec blur
};
