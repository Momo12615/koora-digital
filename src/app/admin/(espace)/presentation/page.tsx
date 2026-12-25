import type { Metadata } from 'next';
import { ExternalLink, Heart, ListChecks, Type, Users } from 'lucide-react';
import { savePresentation } from '@/admin/actions';
import { PRESENTATION_GROUPS } from '@/admin/schema';
import { AdminPage } from '@/admin/ui/AdminPage';
import { PresentationTabs } from '@/admin/ui/PresentationTabs';
import { SettingsForm } from '@/admin/ui/SettingsForm';
import { countContents } from '@/server/admin';
import { requireUser } from '@/server/auth';
import { getPresentation } from '@/server/content';

export const metadata: Metadata = { title: 'Présentation' };

export default async function PresentationPage() {
  await requireUser();
  const [presentation, contents] = await Promise.all([getPresentation(), countContents()]);
  const texts = Object.values(presentation);

  return (
    <AdminPage
      title="Présentation"
      intro="La page qui raconte qui vous êtes : votre histoire, votre vision, vos valeurs et votre équipe."
      actions={(
        <a href="/a-propos" target="_blank" className="inline-flex items-center gap-2 min-h-11 px-3 font-medium hover:underline">
          <ExternalLink size={20} /> Voir sur le site
        </a>
      )}
      stats={[
        { label: 'Textes remplis', value: texts.filter((text) => text.length).length, icon: Type, hint: `Sur ${texts.length}` },
        { label: 'Points forts', value: presentation.strengths.length, icon: ListChecks },
        { label: 'Valeurs visibles', value: contents.get('valeurs')?.visible ?? 0, icon: Heart, to: '/admin/valeurs' },
        { label: 'Personnes visibles', value: contents.get('equipe')?.visible ?? 0, icon: Users, to: '/admin/equipe' },
      ]}
    >
      <PresentationTabs active="textes" />
      <SettingsForm groups={PRESENTATION_GROUPS} values={{ ...presentation }} action={savePresentation} />
    </AdminPage>
  );
}
