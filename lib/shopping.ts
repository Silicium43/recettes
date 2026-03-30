import { Recette } from './recipes';
import {
  SelectionRecette,
  NiveauAppetit,
} from '@/store/shoppingStore';

export function getMultiplicateurAppetit(appetit?: NiveauAppetit): number {
  switch (appetit) {
    case 'petite':
      return 0.8;
    case 'grosse':
      return 1.2;
    default:
      return 1.0;
  }
}

export function getLabelAppetit(appetit?: NiveauAppetit): string {
  switch (appetit) {
    case 'petite':
      return 'Petite faim';
    case 'grosse':
      return 'Grosse faim';
    default:
      return 'Appétit Normal';
  }
}

export type IngredientAgrege = {
  nom: string;
  quantite: number;
  unite: string;
  rayon: string;
};

export type SectionCourses = {
  rayon: string;
  ingredients: IngredientAgrege[];
};

export type BaseItem = {
  nom: string;
};

export function construireListeCourses(
  recettes: Recette[],
  selections: SelectionRecette[],
): { sections: SectionCourses[]; base: BaseItem[] } {
  const mapAgrege = new Map<string, IngredientAgrege>();
  const baseSet = new Set<string>();

  for (const selection of selections) {
    const recette = recettes.find((r) => r.id === selection.idRecette);
    if (!recette) continue;

    const multAppetit = getMultiplicateurAppetit(selection.appetit);
    const facteur =
      (selection.portions / recette.portions_de_base) * multAppetit;

    for (const ing of recette.ingredients) {
      if (ing.rayon === 'Base') {
        baseSet.add(ing.nom);
        continue;
      }

      const key = `${ing.nom}||${ing.unite}||${ing.rayon}`;
      const existant = mapAgrege.get(key);
      const quantiteAjoutee = ing.quantite * facteur;

      if (existant) {
        existant.quantite += quantiteAjoutee;
      } else {
        mapAgrege.set(key, {
          nom: ing.nom,
          quantite: quantiteAjoutee,
          unite: ing.unite,
          rayon: ing.rayon,
        });
      }
    }
  }

  const parRayon = new Map<string, IngredientAgrege[]>();

  for (const ing of Array.from(mapAgrege.values())) {
    const list = parRayon.get(ing.rayon) ?? [];
    list.push(ing);
    parRayon.set(ing.rayon, list);
  }

  const rayonsTries = Array.from(parRayon.keys()).sort((a, b) =>
    a.localeCompare(b, 'fr'),
  );

  const sections: SectionCourses[] = rayonsTries.map((rayon) => ({
    rayon,
    ingredients: (parRayon.get(rayon) ?? []).sort((a, b) =>
      a.nom.localeCompare(b.nom, 'fr'),
    ),
  }));

  const base: BaseItem[] = Array.from(baseSet)
    .sort((a, b) => a.localeCompare(b, 'fr'))
    .map((nom) => ({ nom }));

  return { sections, base };
}

