import { ViewTransition } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Eye, Inbox, MessageSquareHeart, Star } from 'lucide-react';
import { AdminPage } from '@/admin/ui/AdminPage';
import { Badge } from '@/admin/ui/ContentCard';
import { QuoteCard } from '@/admin/ui/QuoteCard';
import { formatDate } from '@/admin/ui/requestLabels';
import { ReviewActions } from '@/admin/ui/ReviewActions';
import { order } from '@/admin/ui/rise';
import { ShareLink } from '@/admin/ui/ShareLink';
import { describeAuthor, REVIEW_PATH } from '@/data/reviews';
import { countReviews, listReviews, type ReviewStatus } from '@/server/admin';
import { requireUser } from '@/server/auth';
import { siteUrl } from '@/server/siteUrl';

export const metadata: Metadata = { title: 'Avis reçus' };

const STATUSES: Record<ReviewStatus, { label: string; tab: string; style: string }> = {
  nouveau: { label: 'À lire', tab: 'À lire', style: 'bg-orange text-petrol' },
  publie: { label: 'Sur le site', tab: 'Sur le site', style: 'bg-green/20 text-petrol' },
  ecarte: { label: 'Pas sur le site', tab: 'Pas sur le site', style: 'bg-gray-medium text-black' },
};

const isStatus = (value = ''): value is ReviewStatus => Object.hasOwn(STATUSES, value);

export default async function Reviews({ searchParams }: { searchParams: Promise<{ etat?: string }> }) {
  await requireUser();
  const { etat } = await searchParams;
  const active = isStatus(etat) ? etat : undefined;
  const [reviews, counts, url] = await Promise.all([listReviews(active), countReviews(), siteUrl(REVIEW_PATH)]);
  const total = counts.nouveau + counts.publie + counts.ecarte;
  const tabs = [
    { label: 'Tous', count: total },
    ...(Object.keys(STATUSES) as ReviewStatus[]).map((status) => ({ status, label: STATUSES[status].tab, count: counts[status] })),
  ];

  return (
    <AdminPage
      title="Avis reçus"
      intro="Vos clients écrivent leur avis, vous choisissez ceux à afficher sur la page d’accueil."
      stats={[
        { label: 'Reçus au total', value: total, icon: MessageSquareHeart },
        { label: 'À lire', value: counts.nouveau, icon: Inbox, alert: counts.nouveau > 0, hint: counts.nouveau ? 'À publier ou non' : 'Tout est à jour' },
        { label: 'Sur le site', value: counts.publie, icon: Eye },
        { label: 'Note moyenne', value: counts.average ? `${counts.average.toFixed(1).replace('.', ',')} sur 5` : 'Aucune', icon: Star },
      ]}
    >
      <ShareLink
        url={url}
        title="Lien pour donner un avis"
        help="Envoyez ce lien à vos clients. Rien n’est affiché sur le site sans votre accord."
        message="Votre avis compte pour nous. Vous pouvez l’écrire ici :"
      />
      <nav aria-label="Trier les avis" style={order(6)} className="rise flex flex-wrap gap-2 mb-6">
        {tabs.map(({ label, count, ...tab }) => {
          const status = 'status' in tab ? tab.status : undefined;
          return (
            <Link
              key={label}
              href={status ? `/admin/avis?etat=${status}` : '/admin/avis'}
              aria-current={status === active ? 'page' : undefined}
              className={`flex items-center min-h-11 px-4 rounded-full font-poppins text-sm font-semibold text-petrol shadow-sm transition-colors duration-200 ${status === active ? 'bg-orange' : 'bg-white hover:bg-orange/15'}`}
            >
              {label} <span className="ml-2 font-inter font-medium">{count}</span>
            </Link>
          );
        })}
      </nav>
      {reviews.length === 0 && (
        <p className="rise bg-white rounded-xl shadow-sm p-6">
          {total ? 'Aucun avis dans cette liste.' : 'Aucun avis pour l’instant. Partagez le lien ci-dessus avec vos clients.'}
        </p>
      )}
      <ul className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {reviews.map((review, index) => {
          const { id, name, quote, stars, status, contact, created_at } = review;
          return (
            <ViewTransition key={id} default="none" update="item" enter="item-in" exit="item-out">
              <li style={order(index + 7)} className="rise h-full">
                <QuoteCard
                  name={name}
                  detail={describeAuthor(review)}
                  quote={quote}
                  stars={stars}
                  badges={<Badge className={STATUSES[status].style}>{STATUSES[status].label}</Badge>}
                  footer={<><p>Reçu le {formatDate(created_at)}</p>{contact && <p>Contact : <span className="font-medium text-petrol">{contact}</span></p>}</>}
                >
                  <ReviewActions id={id} name={name} status={status} testimonial_id={review.testimonial_id} />
                </QuoteCard>
              </li>
            </ViewTransition>
          );
        })}
      </ul>
    </AdminPage>
  );
}
