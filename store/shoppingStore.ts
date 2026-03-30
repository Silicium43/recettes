'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type NiveauAppetit = 'petite' | 'normal' | 'grosse';

export type SelectionRecette = {
  idRecette: string;
  portions: number;
  appetit?: NiveauAppetit;
};

type ShoppingState = {
  selections: SelectionRecette[];
  /** Mis à true après le premier chargement depuis Supabase ; évite d'écraser la liste au premier rendu. Non persisté. */
  isInitialSyncDone: boolean;
  ajouterOuMettreAJourRecette: (
    idRecette: string,
    portions: number,
    appetit?: NiveauAppetit,
  ) => void;
  supprimerRecette: (idRecette: string) => void;
  vider: () => void;
  /** Hydrate le store depuis Supabase (chargement initial). Ne pas appeler après une action utilisateur. */
  setSelectionsFromSupabase: (selections: SelectionRecette[]) => void;
};

export const useShoppingStore = create<ShoppingState>()(
  persist(
    (set) => ({
      selections: [],
      isInitialSyncDone: false,
      ajouterOuMettreAJourRecette: (idRecette, portions, appetit = 'normal') =>
        set((state) => {
          const existante = state.selections.find(
            (s) => s.idRecette === idRecette,
          );
          if (existante) {
            return {
              selections: state.selections.map((s) =>
                s.idRecette === idRecette
                  ? { ...s, portions, appetit }
                  : s,
              ),
            };
          }
          return {
            selections: [...state.selections, { idRecette, portions, appetit }],
          };
        }),
      supprimerRecette: (idRecette) =>
        set((state) => ({
          selections: state.selections.filter(
            (s) => s.idRecette !== idRecette,
          ),
        })),
      vider: () => set({ selections: [] }),
      setSelectionsFromSupabase: (selections) =>
        set({ selections, isInitialSyncDone: true }),
    }),
    {
      name: 'recettes-shopping-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ selections: state.selections }),
    },
  ),
);

