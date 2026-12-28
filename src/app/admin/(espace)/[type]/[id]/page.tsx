import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { deleteContent } from '@/admin/actions';
import { parseId } from '@/admin/parseId';
import { isContentType, SCHEMAS } from '@/admin/schema';
import { getEntryStats, getRegistrationStats } from '@/admin/contentStats';
import { AdminPage } from '@/admin/ui/AdminPage';
import { ContentForm } from '@/admin/ui/ContentForm';
import { FormationTabs } from '@/admin/ui/FormationTabs';
import { TestimonialForm } from '@/admin/ui/TestimonialForm';
import { DeleteButton } from '@/admin/ui/DeleteButton';
import { countRegistrations, findEntry, getGroups, listEntries, NO_REGISTRATIONS } from '@/server/admin';
import { requireUser } from '@/server/auth';

export const metadata: Metadata = { title: 'Modifier' };

export default async function EditPage({ params }: { params: Promise<{ type: string; id: string }> }) {
  await requireUser();
  const { type, id: rawId } = await params;
  if (!isContentType(type)) notFound();
  const { label, add, one, page, titleField, defaults } = SCHEMAS[type];
  const id = parseId(rawId);
  if (rawId !== 'nouveau' && !id) notFound();
  const isFormation = type === 'formations';
  const [groups, entry, entries, registrations] = await Promise.all([
    getGroups(type), id ? findEntry(type, id) : undefined, id ? listEntries(type) : [], isFormation ? countRegistrations() : null,
  ]);
  if (id && !entry) notFound();
  const counts = (id && registrations?.get(id)) || NO_REGISTRATIONS;
  const people = counts.total + counts.cancelled;
  const form = { id, values: entry?.data ?? defaults ?? {}, published: entry?.published ?? true };

  return (
    <AdminPage
      title={entry ? String(entry.data[titleField]) : add}
      back={{ to: `/admin/${type}`, label }}
      stats={entry && (isFormation ? getRegistrationStats(counts, Number(entry.data.seats ?? 0)) : getEntryStats(entry, entries))}
      actions={entry && (
        <div className="flex flex-wrap items-center gap-3">
          {entry.published && (
            <a href={page} target="_blank" className="inline-flex items-center gap-2 min-h-11 px-3 font-medium hover:underline">
              <ExternalLink size={20} /> Voir sur le site
            </a>
          )}
          <DeleteButton
            what={one}
            warning={people ? `${people > 1 ? `Ses ${people} inscrits seront supprimés` : 'Son inscrit sera supprimé'} aussi. Pour garder la liste, cachez plutôt cette formation.` : undefined}
            action={deleteContent.bind(null, type, entry.id, people)}
            then={`/admin/${type}`}
            className="bg-white hover:bg-gray-light"
          />
        </div>
      )}
    >
      {isFormation && entry && <FormationTabs id={entry.id} slug={entry.slug} active="modifier" />}
      {type === 'temoignages'
        ? <TestimonialForm {...form} />
        : <ContentForm type={type} groups={groups} {...form} />}
    </AdminPage>
  );
}
