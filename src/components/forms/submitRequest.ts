import type { NewRequest } from '@/data/requests';
import { saveRequest } from '@/server/saveRequest';

type Email = Pick<NewRequest, 'name' | 'email' | 'phone' | 'details' | 'website'>;

export const sendEmail = async ({ name, email, phone, details, website }: Email, subject: string) => {
  if (website) return true;
  const response = await fetch('https://formsubmit.co/ajax/Kooraguinea@gmail.com', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: subject, Nom: name, Email: email, Telephone: phone, ...details }),
  });
  return response.ok;
};

/** Range la demande dans le back-office et prévient par email. Un seul des deux suffit pour ne pas la perdre. */
export const submitRequest = async (request: NewRequest, subject: string) => {
  const results = await Promise.allSettled([saveRequest(request), sendEmail(request, subject)]);
  return results.some((result) => result.status === 'fulfilled' && result.value);
};
