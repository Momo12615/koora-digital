import type { Metadata } from 'next';
import { ChartNoAxesColumn, Phone, Share2, Type } from 'lucide-react';
import { AdminPage } from '@/admin/ui/AdminPage';
import { saveSettings } from '@/admin/actions';
import { SETTINGS_GROUPS } from '@/admin/schema';
import { SettingsForm } from '@/admin/ui/SettingsForm';
import type { SiteSettings } from '@/data/types';
import { requireUser } from '@/server/auth';
import { getSettings } from '@/server/content';

export const metadata: Metadata = { title: 'Infos du site' };

export default async function SettingsPage() {
  await requireUser();
  const settings = await getSettings();
  const [contact, social, hero] = SETTINGS_GROUPS.map(({ fields }) => ({
    filled: fields.filter(({ name }) => settings[name as keyof SiteSettings]).length, total: fields.length,
  }));
  return (
    <AdminPage
      title="Infos du site"
      intro="Vos coordonnées, vos réseaux sociaux et les textes de la page d’accueil."
      stats={[
        { label: 'Coordonnées remplies', value: contact.filled, icon: Phone, hint: `Sur ${contact.total}` },
        { label: 'Réseaux sociaux affichés', value: social.filled, icon: Share2, hint: `Sur ${social.total}` },
        { label: 'Textes d’accueil remplis', value: hero.filled, icon: Type, hint: `Sur ${hero.total}` },
        { label: 'Chiffres clés affichés', value: ([1, 2, 3, 4] as const).filter((n) => settings[`stat${n}Value`]).length, icon: ChartNoAxesColumn, hint: 'Sur 4' },
      ]}
    >
      <SettingsForm groups={SETTINGS_GROUPS} values={settings} action={saveSettings} />
    </AdminPage>
  );
}
