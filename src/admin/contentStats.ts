import {
  CalendarDays, Eye, EyeOff, FileText, GraduationCap, ImageOff, Layers, ListOrdered, Star, Trophy, UserCheck, UserPlus, Users, UserX,
} from 'lucide-react';
import type { ContentType } from '@/data/types';
import type { AdminEntry, RegistrationCounts } from '@/server/admin';
import type { FormationInfo } from './ui/FormationCard';
import type { Stat } from './ui/StatCards';

const missing = (entries: AdminEntry[], field: string) => entries.filter(({ data }) => !data[field]).length;

interface Extra {
  formations: FormationInfo[];
  /** Demandes de devis reçues. */
  quotes: number;
  /** Service le plus cité dans ces demandes. */
  mostWanted?: string;
}

/** Chiffres affichés en haut de la liste de chaque type de contenu. */
export const getListStats = (type: ContentType, entries: AdminEntry[], { formations, quotes, mostWanted }: Extra): Stat[] => {
  const visible = entries.filter(({ published }) => published).length;
  const base: Stat[] = [
    { label: 'Au total', value: entries.length, icon: Layers },
    { label: 'Visibles sur le site', value: visible, icon: Eye },
    { label: 'Cachés', value: entries.length - visible, icon: EyeOff },
  ];

  switch (type) {
    case 'formations': {
      const total = formations.reduce((sum, formation) => sum + formation.total, 0);
      const fresh = formations.reduce((sum, formation) => sum + formation.fresh, 0);
      return [
        { label: 'Inscrits', value: total, icon: Users, hint: 'Toutes formations' },
        { label: 'Inscrits à voir', value: fresh, icon: UserPlus, alert: fresh > 0, hint: fresh ? 'À appeler ou à confirmer' : 'Tout est à jour' },
        { label: 'Inscriptions ouvertes', value: formations.filter(({ canRegister }) => canRegister).length, icon: GraduationCap, hint: `Sur ${entries.length} formations` },
        { label: 'Visibles sur le site', value: visible, icon: Eye, hint: `${entries.length - visible} cachée${entries.length - visible > 1 ? 's' : ''}` },
      ];
    }
    case 'realisations':
    case 'equipe':
      return [...base, { label: 'Sans photo', value: missing(entries, 'image'), icon: ImageOff, hint: 'Ajoutez une photo pour un meilleur effet' }];
    case 'valeurs':
      return base;
    case 'services':
      return [
        base[0],
        { label: 'Visibles sur le site', value: visible, icon: Eye, hint: `${entries.length - visible} caché${entries.length - visible > 1 ? 's' : ''}` },
        { label: 'Demandes de devis', value: quotes, icon: FileText, to: '/admin/demandes' },
        { label: 'Le plus demandé', value: mostWanted ?? 'Pas encore de devis', icon: Trophy },
      ];
    case 'temoignages': {
      const average = entries.reduce((sum, { data }) => sum + Number(data.stars), 0) / (entries.length || 1);
      return [...base, { label: 'Note moyenne', value: entries.length ? `${average.toFixed(1).replace('.', ',')} sur 5` : 'Aucune', icon: Star }];
    }
  }
};

export const getRegistrationStats = (counts: RegistrationCounts, seats: number): Stat[] => [
  { label: 'Inscrits', value: counts.total, icon: Users, hint: seats ? `Sur ${seats} places` : 'Sans limite de places' },
  { label: 'À voir', value: counts.fresh, icon: UserPlus, alert: counts.fresh > 0 },
  { label: 'Confirmés', value: counts.confirmed, icon: UserCheck },
  { label: 'Annulés', value: counts.cancelled, icon: UserX },
];

const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeZone: 'Africa/Conakry' });

export const getEntryStats = (entry: AdminEntry, entries: AdminEntry[]): Stat[] => [
  { label: 'Sur le site', value: entry.published ? 'Visible' : 'Caché', icon: entry.published ? Eye : EyeOff },
  { label: 'Place dans la liste', value: `${entries.findIndex(({ id }) => id === entry.id) + 1} sur ${entries.length}`, icon: ListOrdered },
  { label: 'Dernière modification', value: dateFormat.format(entry.updated_at), icon: CalendarDays },
];
