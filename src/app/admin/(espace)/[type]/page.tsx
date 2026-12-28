import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Plus } from 'lucide-react';
import { isContentType, SCHEMAS } from '@/admin/schema';
import { getListStats } from '@/admin/contentStats';
import { AdminPage } from '@/admin/ui/AdminPage';
import { ContentList } from '@/admin/ui/ContentList';
import { Button } from '@/components/ui/Button';
import type { FormationInfo } from '@/admin/ui/FormationCard';
import { PresentationTabs } from '@/admin/ui/PresentationTabs';
import { order } from '@/admin/ui/rise';
import { TestimonialsSummary } from '@/admin/ui/TestimonialsSummary';
import { remainingSeats } from '@/data/formations';
import { describeAuthor, REVIEW_PATH } from '@/data/reviews';
import {
  countQuotes, countRegistrations, countReviews, listEntries, NO_REGISTRATIONS, type AdminEntry, type RegistrationCounts,
} from '@/server/admin';
import { requireUser } from '@/server/auth';
import { siteUrl } from '@/server/siteUrl';

type Props = { params: Promise<{ type: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  return { title: isContentType(type) ? SCHEMAS[type].label : 'Page introuvable' };
}

const readFormation = ({ slug, data }: AdminEntry, counts: RegistrationCounts): FormationInfo => {
  const seats = String(data.seats ?? '');
  const open = data.open === true;
  return {
    ...counts,
    slug,
    category: String(data.category),
    level: String(data.level),
    duration: String(data.duration),
    startDate: String(data.startDate ?? ''),
    place: String(data.place ?? ''),
    seats: Number(seats),
    popular: data.popular === true,
    open,
    canRegister: open && remainingSeats({ seats }, counts.total) !== 0,
  };
};

export default async function ContentPage({ params }: Props) {
  await requireUser();
  const { type } = await params;
  if (!isContentType(type)) notFound();
  const { label, intro, add, one, titleField, detailField, imageField } = SCHEMAS[type];
  const isTestimonials = type === 'temoignages';
  const [entries, registrations, quotes, reviews, reviewUrl] = await Promise.all([
    listEntries(type), type === 'formations' ? countRegistrations() : null, type === 'services' ? countQuotes() : null,
    isTestimonials ? countReviews() : null, isTestimonials ? siteUrl(REVIEW_PATH) : '',
  ]);
  const rows = entries.map((entry) => ({
    id: entry.id,
    published: entry.published,
    title: String(entry.data[titleField]),
    detail: type === 'temoignages'
      ? describeAuthor({ role: String(entry.data.role), company: String(entry.data.company) })
      : String(entry.data[detailField]),
    image: imageField ? String(entry.data[imageField] ?? '') : '',
    icon: String(entry.data.icon ?? ''),
    formation: registrations && readFormation(entry, registrations.get(entry.id) ?? NO_REGISTRATIONS),
    member: type === 'equipe' ? {
      bio: String(entry.data.bio), linkedin: String(entry.data.linkedin), facebook: String(entry.data.facebook),
    } : null,
    testimonial: type === 'temoignages' ? { quote: String(entry.data.quote), stars: Number(entry.data.stars) } : null,
    service: quotes && {
      summary: String(entry.data.shortDesc),
      url: String(entry.data.url ?? ''),
      included: [entry.data.livrables].flat().map(String),
      quotes: quotes.byService.get(entry.id) ?? 0,
    },
  }));
  const mostWanted = rows.reduce<(typeof rows)[number] | null>((best, row) => (
    (row.service?.quotes ?? 0) > (best?.service?.quotes ?? 0) ? row : best
  ), null);

  return (
    <AdminPage
      title={label}
      intro={`${intro} Les flèches changent l’ordre sur le site.`}
      actions={<Button to={`/admin/${type}/nouveau`} size="lg"><Plus size={20} /> {add}</Button>}
      stats={getListStats(type, entries, { formations: rows.flatMap(({ formation }) => formation ?? []), quotes: quotes?.total ?? 0, mostWanted: mostWanted?.title, unread: reviews?.nouveau ?? 0 })}
    >
      {(type === 'valeurs' || type === 'equipe') && <PresentationTabs active={type} />}
      {isTestimonials && <TestimonialsSummary stars={entries.map(({ data }) => Number(data.stars))} reviewUrl={reviewUrl} />}
      {rows.length
        ? <ContentList type={type} one={one} rows={rows} />
        : <p style={order(5)} className="rise bg-white rounded-xl shadow-sm p-6">La liste est vide. Utilisez le bouton « {add} » pour commencer.</p>}
    </AdminPage>
  );
}
