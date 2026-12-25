import { notFound } from 'next/navigation';

/** Adresse inconnue : affiche la page 404 du site (le site et `/admin` ont chacun leur mise en page). */
export default function UnknownPage() {
  notFound();
}
