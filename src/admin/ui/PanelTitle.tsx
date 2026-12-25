import type { LucideIcon } from 'lucide-react';

/** Titre d'un grand bloc blanc, avec son symbole. */
export const PanelTitle = ({ icon: Icon, title, help }: { icon: LucideIcon; title: string; help?: string }) => (
  <div className="flex items-center gap-4">
    <span className="p-3 rounded-xl bg-orange/15 text-petrol"><Icon size={24} aria-hidden="true" /></span>
    <div className="min-w-0">
      <h2 className="text-xl text-petrol">{title}</h2>
      {help && <p className="mt-1 text-gray-dark">{help}</p>}
    </div>
  </div>
);
