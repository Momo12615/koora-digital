'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

const RATINGS = ['Très déçu', 'Déçu', 'Correct', 'Satisfait', 'Très satisfait'];

/** Choix d'une note sur 5, en cliquant sur les étoiles. 0 : pas encore de note. */
export const StarPicker = ({ name, value, onChange }: { name: string; value: number; onChange: (value: number) => void }) => {
  const [hovered, setHovered] = useState(0);
  const lit = hovered || value;

  return (
    <div className="flex flex-wrap items-center gap-x-3">
      <div className="flex -ml-2" onMouseLeave={() => setHovered(0)}>
        {RATINGS.map((rating, index) => {
          const stars = index + 1;
          return (
            <label key={rating} onMouseEnter={() => setHovered(stars)} className="p-2 rounded-xl cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-petrol">
              <input type="radio" name={name} value={stars} checked={value === stars} onChange={() => onChange(stars)} className="sr-only" />
              <Star size={32} aria-hidden="true" className={`transition-[scale,color,fill] duration-200 ${stars <= lit ? 'fill-orange text-orange scale-110' : 'text-gray'}`} />
              <span className="sr-only">{stars} sur 5, {rating.toLowerCase()}</span>
            </label>
          );
        })}
      </div>
      <span aria-hidden="true" className="font-medium text-petrol">{lit > 0 && RATINGS[lit - 1]}</span>
    </div>
  );
};
