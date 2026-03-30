import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useState, useEffect } from 'react';

export type Appetit = 'petit' | 'normal' | 'gros';

export interface Meal {
  id_recette: number;
  portions: number;
  appetit: Appetit;
}

interface ShoppingState {
  meals: Meal[];
  addMeal: (meal: Meal) => void;
  removeMeal: (id_recette: number) => void;
}

export const useShoppingStore = create<ShoppingState>()(
  persist(
    (set) => ({
      meals: [],
      addMeal: (meal) =>
        set((state) => {
          // Si la recette est déjà dans les intentions, on la remplace/mise à jour
          const filteredMeals = state.meals.filter((m) => m.id_recette !== meal.id_recette);
          return { meals: [...filteredMeals, meal] };
        }),
      removeMeal: (id_recette) =>
        set((state) => ({
          meals: state.meals.filter((m) => m.id_recette !== id_recette),
        })),
    }),
    {
      name: 'shopping-storage', // nom de la clé dans le localStorage
    }
  )
);

/**
 * Custom hook pour éviter les problèmes d'hydratation avec Zustand Persist et Next.js (SSR)
 * Exemple d'utilisation: 
 * const meals = useStore(useShoppingStore, (state) => state.meals);
 */
export function useStore<T, F>(
  store: (callback: (state: T) => unknown) => unknown,
  callback: (state: T) => F
) {
  const result = store(callback) as F;
  const [data, setData] = useState<F>();

  useEffect(() => {
    setData(result);
  }, [result]);

  return data;
}
