import { Star } from 'lucide-react';

/** Note sur 5 : étoiles pleines, puis étoiles vides. */
export const Stars = ({ count, size = 16 }: { count: number; size?: number }) => (
  <span role="img" aria-label={`Note : ${count} sur 5`} className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} size={size} className={n <= count ? 'fill-orange text-orange' : 'text-gray-medium'} />
    ))}
  </span>
);
