'use client';

import { Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { copyLink } from './copyLink';
import { order } from './rise';

const ACTION = 'inline-flex items-center gap-2 min-h-10 px-3 font-medium text-petrol hover:underline';

interface ShareLinkProps {
  url: string;
  title: string;
  help: string;
  /** Texte placé devant le lien dans WhatsApp. */
  message: string;
}

export const ShareLink = ({ url, title, help, message }: ShareLinkProps) => (
    <section style={order(5)} className="rise shadow-sm bg-white rounded-xl p-5 sm:p-8 mb-6">
      <h2 className="text-xl text-petrol">{title}</h2>
      <p className="mt-1 mb-4 text-gray-dark">{help}</p>
      <input readOnly value={url} aria-label={title} onFocus={(event) => event.target.select()} className="field mb-4" />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => copyLink(url)}><Copy size={20} /> Copier le lien</Button>
        <a href={`https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`} target="_blank" rel="noopener noreferrer" className={ACTION}>
          <MessageCircle size={20} /> Partager sur WhatsApp
        </a>
        <a href={url} target="_blank" className={ACTION}><ExternalLink size={20} /> Voir la page</a>
      </div>
    </section>
);
