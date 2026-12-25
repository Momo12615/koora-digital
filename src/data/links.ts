const digits = (phone: string) => phone.replace(/\D/g, '');

/** Chiffres d'un numéro, avec l'indicatif de la Guinée ajouté aux numéros locaux de 9 chiffres. */
export const withCountry = (phone: string) => {
  const local = digits(phone).replace(/^00/, '');
  return /^6\d{8}$/.test(local) ? `224${local}` : local;
};

export const servicePath = (slug: string) => `/services/${slug}`;
export const registrationPath = (slug: string) => `/inscription/${slug}`;

/** « https://linkedin.com » seul ne mène à aucun profil. */
export const isProfile = (url: string) => URL.canParse(url) && new URL(url).pathname.length > 1;

export const telLink = (phone: string) => `tel:+${digits(phone)}`;
export const whatsappLink = (phone: string, text = '') => (
  `https://wa.me/${digits(phone)}${text && `?text=${encodeURIComponent(text)}`}`
);
