import { toast } from 'sonner';

/** Sans https, le navigateur n'offre pas `clipboard` : l'ancienne commande prend le relais. */
const legacyCopy = (text: string) => {
  const area = document.createElement('textarea');
  area.value = text;
  document.body.append(area);
  area.select();
  const copied = document.execCommand('copy');
  area.remove();
  return copied;
};

export const copyLink = async (url: string) => {
  const copied = await navigator.clipboard?.writeText(url).then(() => true, () => false);
  if (copied || legacyCopy(url)) toast.success('Le lien est copié. Collez-le où vous voulez.');
  else toast.error('La copie n’a pas marché. Sélectionnez le lien et copiez-le vous-même.');
};
