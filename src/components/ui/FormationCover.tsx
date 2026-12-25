import type { Formation, PortfolioTone } from '@/data/types';
import { ProjectVisual } from './ProjectVisual';

const STYLES: Record<string, { tone: PortfolioTone; icon: string }> = {
  Marketing: { tone: 'orange', icon: 'TrendingUp' },
  Création: { tone: 'blue', icon: 'Camera' },
  Développement: { tone: 'petrol', icon: 'Laptop' },
  Branding: { tone: 'yellow', icon: 'Palette' },
};

interface FormationCoverProps {
  formation: Pick<Formation, 'title' | 'category' | 'image'>;
  sizes: string;
  className?: string;
}

/** Photo de couverture ; tant qu'il n'y en a pas, une illustration aux couleurs de la catégorie. */
export const FormationCover = ({ formation: { title, category, image }, sizes, className }: FormationCoverProps) => (
  <ProjectVisual
    item={{ title, image, category: 'Formation', ...(STYLES[category] ?? { tone: 'petrol', icon: 'GraduationCap' }) }}
    sizes={sizes}
    className={className}
  />
);
