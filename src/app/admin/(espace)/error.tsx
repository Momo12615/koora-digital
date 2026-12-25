'use client';

import { Button } from '@/components/ui/Button';

export default function AdminError() {
  return (
    <div className="rise m-4 sm:m-8 bg-white rounded-xl shadow-sm p-8 text-center">
      <h1 className="text-2xl text-petrol mb-3">La page n’a pas pu s’ouvrir</h1>
      <p className="mb-6">Vérifiez votre connexion internet, puis réessayez.</p>
      <Button onClick={() => window.location.reload()}>Réessayer</Button>
    </div>
  );
}
