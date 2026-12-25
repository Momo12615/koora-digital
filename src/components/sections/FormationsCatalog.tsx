'use client';

import { useState } from 'react';
import { CalendarDays, Check, MapPin, Users } from 'lucide-react';
import { FilterBar } from '@/components/ui/FilterBar';
import { Card } from '@/components/ui/Card';
import { FormationCover } from '@/components/ui/FormationCover';
import { Button } from '@/components/ui/Button';
import { formatDay, isPast, seatsLabel } from '@/data/formations';
import { registrationPath } from '@/data/links';
import type { Entry } from '@/data/types';

type CatalogFormation = Entry<'formations'> & { remaining: number | null };

const sessionFacts = ({ startDate, place, remaining }: CatalogFormation) => [
  { icon: CalendarDays, text: startDate && !isPast(startDate) && `Le ${formatDay(startDate)}` },
  { icon: MapPin, text: place },
  { icon: Users, text: remaining !== null && seatsLabel(remaining) },
].filter(({ text }) => text);

export const FormationsCatalog = ({ formations }: { formations: CatalogFormation[] }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = ['Tous', ...new Set(formations.map((formation) => formation.category))];

  const filteredFormations = selectedCategory === 'Tous'
    ? formations
    : formations.filter(f => f.category === selectedCategory);

  return (
    <div>
      <FilterBar categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />

      <section className="pt-12 pb-20">
        <div className="container-koora grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFormations.map((formation) => (
            <Card key={formation.id} className="group flex flex-col h-full">
              <FormationCover formation={formation} sizes="(min-width: 1024px) 350px, (min-width: 768px) 50vw, 100vw" className="h-48 shrink-0 mb-5 rounded-xl" />
              <div className="flex items-center justify-between gap-2 min-h-7 mb-2">
                <span className="text-sm text-gray">{formation.category}, {formation.level.toLowerCase()}</span>
                {formation.popular && (
                  <span className="bg-orange/15 text-petrol text-sm px-3 py-1 rounded-full font-poppins font-semibold">
                    Populaire
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-bold text-petrol mb-3">{formation.title}</h2>
              <p className="mb-6">{formation.description}</p>
              {sessionFacts(formation).length > 0 && (
                <ul className="space-y-2 mb-6 text-sm">
                  {sessionFacts(formation).map(({ icon: Icon, text }) => (
                    <li key={String(text)} className="flex items-center gap-2"><Icon size={16} className="text-petrol shrink-0" /> {text}</li>
                  ))}
                </ul>
              )}

              <div className="border-t border-gray-medium pt-4 flex-grow">
                <h3 className="text-base font-semibold text-petrol mb-2">Au programme</h3>
                <ul className="space-y-2">
                  {formation.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2 text-sm">
                      <Check size={16} className="text-orange shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-medium pt-4 mt-6 flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-sm text-gray">Durée : {formation.duration}</span>
                  <span className="font-poppins font-bold text-petrol">{formation.price}</span>
                </div>
                {formation.open && formation.remaining !== 0
                  ? <Button size="sm" to={registrationPath(formation.slug)}>S'inscrire</Button>
                  : <span className="text-sm text-gray-dark">{formation.open ? 'Complet' : 'Inscriptions fermées'}</span>}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
