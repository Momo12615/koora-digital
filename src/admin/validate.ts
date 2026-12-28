import { ICONS } from '@/data/icons';
import type { FieldGroup } from './schema';

export type Values = Record<string, string | string[] | boolean>;
export type Errors = Record<string, string>;

export const TONES = [
  { value: 'petrol', label: 'Bleu pétrole', className: 'bg-petrol' },
  { value: 'orange', label: 'Orange', className: 'bg-orange' },
  { value: 'blue', label: 'Bleu', className: 'bg-blue' },
  { value: 'yellow', label: 'Jaune', className: 'bg-yellow' },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (value: string) => EMAIL.test(value);

const isWebAddress = (value: string) => {
  try {
    return /^https?:$/.test(new URL(value).protocol);
  } catch {
    return false;
  }
};

const isPageOf = (value: string, host: string) => {
  const url = new URL(value);
  return url.protocol === 'https:' && url.host === host && url.pathname.length > 1;
};

const LIMITS = { text: 200, textarea: 3000 };

/** « www.exemple.com » est accepté : on ajoute le début de l'adresse. */
export const completeUrl = (typed: string) => (/^[\w-]+(\.[\w-]+)+([/?#]|$)/.test(typed) ? `https://${typed}` : typed);

/** Lit un formulaire selon sa description et renvoie les valeurs propres et les erreurs à corriger. */
export const readForm = (groups: FieldGroup[], form: FormData) => {
  const values: Values = {};
  const errors: Errors = {};

  for (const field of groups.flatMap((group) => group.fields)) {
    const { name, kind, required } = field;
    const typed = String(form.get(name) ?? '').trim();
    const raw = kind === 'url' ? completeUrl(typed) : typed;

    if (kind === 'toggle') {
      values[name] = raw === 'on';
      continue;
    }
    if (kind === 'lines') {
      // Une seule zone de texte, ou un champ par ligne.
      const lines = form.getAll(name).flatMap((part) => String(part).split('\n')).map((line) => line.trim()).filter(Boolean);
      values[name] = lines;
      if (required && !lines.length) errors[name] = 'Écrivez au moins une ligne.';
      else if (lines.length > 30 || lines.some((line) => line.length > LIMITS.text)) {
        errors[name] = 'Texte trop long : 30 lignes au maximum, assez courtes.';
      }
      continue;
    }

    values[name] = raw;
    const limit = kind === 'textarea' ? LIMITS.textarea : LIMITS.text;
    if (!raw) {
      if (required) errors[name] = kind === 'choice' || kind === 'icon' || kind === 'tone' ? 'Faites un choix.' : 'Ce champ est obligatoire.';
    } else if (kind !== 'url' && raw.length > limit) {
      errors[name] = `Texte trop long : ${limit} caractères au maximum.`;
    } else if (kind === 'url' && (!isWebAddress(raw) || raw.length > 500)) {
      errors[name] = 'Adresse incorrecte, par exemple https://www.exemple.com';
    } else if (kind === 'url' && field.host && !isPageOf(raw, field.host)) {
      errors[name] = `Ce lien doit commencer par https://${field.host}/`;
    } else if (kind === 'email' && !isEmail(raw)) {
      errors[name] = 'Adresse email incorrecte, par exemple nom@exemple.com.';
    } else if (kind === 'phone' && !/^\+[\d\s().-]{8,24}$/.test(raw)) {
      errors[name] = 'Écrivez le numéro avec l’indicatif, par exemple +224 614 00 00 00.';
    } else if (kind === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(raw) || Number.isNaN(Date.parse(raw)))) {
      errors[name] = 'Date incorrecte.';
    } else if (kind === 'number' && !/^[1-9]\d{0,3}$/.test(raw)) {
      errors[name] = 'Écrivez un nombre entre 1 et 9999.';
    } else if (kind === 'image' && !/^\/(images|membreAssets)\/[\w.-]+$/.test(raw)) {
      errors[name] = 'Image non reconnue. Envoyez-la de nouveau.';
    } else if (
      (kind === 'choice' && !field.options.some((option) => option.value === raw))
      || (kind === 'icon' && !Object.hasOwn(ICONS, raw))
      || (kind === 'tone' && !TONES.some((tone) => tone.value === raw))
    ) {
      errors[name] = 'Ce choix n’existe plus. Choisissez-en un autre.';
    }
  }
  return { values, errors };
};
