import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface SaveBarProps {
  saving: boolean;
  uploading: boolean;
  cancelTo?: string;
  /** Petit rappel à côté du bouton. */
  note?: string;
}

/** Bouton d'enregistrement toujours visible en bas de l'écran. */
export const SaveBar = ({ saving, uploading, cancelTo, note }: SaveBarProps) => (
  <div className="sticky bottom-0 z-10 -mx-4 sm:mx-0 px-4 sm:px-8 py-4 bg-white border-t border-gray-medium sm:rounded-t-xl shadow-md flex items-center gap-4">
    <Button type="submit" size="lg" disabled={saving || uploading}>
      {uploading ? 'Photo en cours d’envoi…' : saving ? 'Enregistrement…' : 'Enregistrer'}
    </Button>
    {cancelTo && <Link href={cancelTo} className="font-medium text-petrol hover:underline p-2">Annuler</Link>}
    <p role="status" className="text-sm text-gray-dark">{note}</p>
  </div>
);
