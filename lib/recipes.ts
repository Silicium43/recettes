import recettesData from '@/recettes_quotidien_france.json';

export type Ingredient = {
  nom: string;
  quantite: number;
  unite: string;
  rayon: string;
};

export type Recette = {
  id: string;
  titre: string;
  temps_preparation_minutes: number;
  regimes: string[];
  allergenes: string[];
  materiel: string[];
  portions_de_base: number;
  ingredients: Ingredient[];
  etapes: string[];
};

export const recettes = recettesData as Recette[];

export function getRecetteById(id: string): Recette | undefined {
  return recettes.find((r) => r.id === id);
}

export function formatDuree(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return 'Temps NC';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

const GRADIENTS = [
  'from-emerald-600 to-teal-900',
  'from-violet-600 to-indigo-900',
  'from-amber-600 to-orange-900',
  'from-rose-600 to-pink-900',
  'from-cyan-600 to-sky-900',
  'from-lime-600 to-green-900',
  'from-fuchsia-600 to-purple-900',
  'from-orange-600 to-amber-900',
] as const;

export function getGradientForRecette(id: string, titre: string): string {
  const str = id + titre;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

