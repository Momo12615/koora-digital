'use client';

import { Copy } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { copyLink } from './copyLink';

export const CopyLinkButton = ({ url }: { url: string }) => (
  <Button onClick={() => copyLink(url)}><Copy size={20} /> Copier le lien</Button>
);
