import {
  Award, BookOpen, Briefcase, Building2, Camera, Car, CupSoda, Eye, Globe, GraduationCap, Hammer, Handshake,
  HeartPulse,
  Landmark, Laptop, Lightbulb, Megaphone, Music, Package, Palette, Pickaxe, Plane, Shirt, ShoppingBasket, Smartphone,
  Sprout, Star, TrendingUp, Trophy, Users, Utensils, Video, type LucideIcon,
} from 'lucide-react';

/** Icônes proposées dans le back-office. La clé est enregistrée en base : ne pas la renommer. */
export const ICONS: Record<string, { label: string; icon: LucideIcon }> = {
  Palette: { label: 'Palette', icon: Palette },
  Globe: { label: 'Internet', icon: Globe },
  Laptop: { label: 'Ordinateur', icon: Laptop },
  Smartphone: { label: 'Téléphone', icon: Smartphone },
  TrendingUp: { label: 'Croissance', icon: TrendingUp },
  Users: { label: 'Personnes', icon: Users },
  Megaphone: { label: 'Publicité', icon: Megaphone },
  Camera: { label: 'Photo', icon: Camera },
  Video: { label: 'Vidéo', icon: Video },
  Music: { label: 'Musique', icon: Music },
  GraduationCap: { label: 'Formation', icon: GraduationCap },
  BookOpen: { label: 'Livre', icon: BookOpen },
  Award: { label: 'Récompense', icon: Award },
  Trophy: { label: 'Trophée', icon: Trophy },
  Lightbulb: { label: 'Idée', icon: Lightbulb },
  Handshake: { label: 'Accord', icon: Handshake },
  Eye: { label: 'Regard', icon: Eye },
  Star: { label: 'Étoile', icon: Star },
  Briefcase: { label: 'Entreprise', icon: Briefcase },
  Building2: { label: 'Immeuble', icon: Building2 },
  Landmark: { label: 'Banque', icon: Landmark },
  HeartPulse: { label: 'Santé', icon: HeartPulse },
  Shirt: { label: 'Mode', icon: Shirt },
  ShoppingBasket: { label: 'Commerce', icon: ShoppingBasket },
  Package: { label: 'Livraison', icon: Package },
  Utensils: { label: 'Restaurant', icon: Utensils },
  CupSoda: { label: 'Boisson', icon: CupSoda },
  Sprout: { label: 'Nature', icon: Sprout },
  Pickaxe: { label: 'Mine', icon: Pickaxe },
  Hammer: { label: 'Construction', icon: Hammer },
  Car: { label: 'Transport', icon: Car },
  Plane: { label: 'Voyage', icon: Plane },
};

export const getIcon = (name: string): LucideIcon => ICONS[name]?.icon ?? Star;
