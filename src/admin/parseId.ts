/** Numéro lu dans l'adresse, ou `null` s'il n'est pas valable. */
export const parseId = (value: string) => (/^\d{1,9}$/.test(value) ? Number(value) : null);
