'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import Image from 'next/image';
import { ImagePlus, LoaderCircle, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';

const MAX_SIDE = 2000;

/** Réduit la photo dans le navigateur : l'envoi reste rapide, même avec une connexion lente. */
const shrink = async (file: File) => {
  const bitmap = await createImageBitmap(file);
  const ratio = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * ratio);
  canvas.height = Math.round(bitmap.height * ratio);
  const context = canvas.getContext('2d');
  if (!context) throw new Error('canvas');
  context.fillStyle = '#FFFFFF';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('blob'))), 'image/jpeg', 0.86);
  });
};

interface ImageFieldProps {
  name: string;
  defaultValue: string;
  describedBy?: string;
  onBusy: (busy: boolean) => void;
}

export const ImageField = ({ name, defaultValue, describedBy, onBusy }: ImageFieldProps) => {
  const [path, setPath] = useState(defaultValue);
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const send = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setSending(true);
    onBusy(true);
    try {
      const photo = await shrink(file).catch(() => null);
      if (!photo) {
        toast.error('Cette photo ne peut pas être lue. Choisissez une image JPG ou PNG.');
        return;
      }
      const response = await fetch('/admin/envoi', { method: 'POST', body: photo });
      const answer: { path?: string; message?: string } = await response.json();
      if (answer.path) setPath(answer.path);
      else toast.error(answer.message ?? 'La photo n’est pas partie. Réessayez.');
    } catch {
      toast.error('La photo n’est pas partie. Vérifiez votre connexion internet, puis réessayez.');
    } finally {
      setSending(false);
      onBusy(false);
    }
  };

  return (
    <div>
      <input type="hidden" name={name} value={path} />
      <input ref={input} id={name} type="file" accept="image/*" onChange={send} aria-describedby={describedBy} tabIndex={-1} className="sr-only" />
      {path && (
        <div className="relative h-56 max-w-md rounded-xl overflow-hidden bg-gray-light mb-3">
          <Image src={path} alt="Photo choisie" fill sizes="448px" className="object-contain" />
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" disabled={sending} onClick={() => input.current?.click()}>
          {sending ? <LoaderCircle size={20} className="animate-spin" /> : <ImagePlus size={20} />}
          {sending ? 'Envoi de la photo…' : path ? 'Changer la photo' : 'Choisir une photo'}
        </Button>
        {path && !sending && (
          <button type="button" onClick={() => setPath('')} className="inline-flex items-center gap-2 min-h-10 px-3 font-medium text-petrol hover:underline cursor-pointer">
            <Trash2 size={20} /> Retirer
          </button>
        )}
      </div>
    </div>
  );
};
