/** Données structurées (schema.org), lues par les moteurs de recherche et les IA. */
export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    // `<` est remplacé pour qu'un texte du back-office ne puisse pas fermer la balise.
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }}
  />
);
