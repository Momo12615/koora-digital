import { Button } from '@/components/ui/Button';

export default function AdminNotFound() {
  return (
    <div className="rise m-4 sm:m-8 bg-white rounded-xl shadow-sm p-8 text-center">
      <h1 className="text-2xl text-petrol mb-3">Cet élément n’existe plus</h1>
      <p className="mb-6">Il a peut-être été supprimé.</p>
      <Button to="/admin">Retour à l’accueil</Button>
    </div>
  );
}
