import type { ReactNode } from 'react';
import { AdminNav } from '@/admin/ui/AdminNav';
import { countRegistrations, countRequests, countReviews } from '@/server/admin';
import { requireUser } from '@/server/auth';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  const [requests, registrations, reviews] = await Promise.all([countRequests(), countRegistrations(), countReviews()]);
  const badges = {
    '/admin/demandes': requests.nouvelle,
    '/admin/avis': reviews.nouveau,
    '/admin/formations': [...registrations.values()].reduce((sum, { fresh }) => sum + fresh, 0),
  };
  return (
    <div className="min-h-svh bg-gray-light lg:grid lg:grid-cols-[264px_1fr]">
      <AdminNav userName={user.name} badges={badges} />
      <main className="min-w-0">{children}</main>
    </div>
  );
}
